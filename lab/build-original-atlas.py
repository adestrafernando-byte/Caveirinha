#!/usr/bin/env python3
"""Build the lab atlas from an extracted Caveirinha Alfa 0.4 assets directory."""

import argparse
import json
from pathlib import Path

from PIL import Image


HERO_CELL = (112, 96)
HERO_PIVOT = (56, 78)
CAT_CELL = (48, 40)
CAT_PIVOT = (24, 32)
GAP = 2
ATLAS_WIDTH = 912

# Transparent masks for recognizable fragments from adjacent source cells.
RUN_DEBRIS = {
    1: [(0, 0, 11, 72)],
    2: [(0, 0, 10, 72), (38, 56, 40, 63)],
    3: [(39, 57, 42, 61)],
    5: [(0, 0, 10, 72)],
}
CAT_RUN_DEBRIS = {
    1: [(13, 20, 16, 24)],
    2: [(0, 0, 18, 32)],
    3: [(0, 0, 18, 32)],
    4: [(32, 12, 36, 17), (32, 24, 36, 28)],
}
ATTACK_DEBRIS = {
    2: [(328, 160, 362, 362)],
    11: [(0, 0, 30, 115)],
}
# X starts from the Alfa's original alignment. Adjust Y to each original's ground contact.
ATTACK_PIVOTS = [
    (170, 330), (170, 331), (160, 337), (150, 341),
    (200, 321), (180, 324), (170, 324), (175, 324),
    (184, 282), (175, 283), (175, 279), (184, 283),
]


def load(source, filename, expected_size):
    with Image.open(source / filename) as image:
        if image.size != expected_size or image.mode != 'RGBA':
            raise ValueError(f'Unexpected source image dimensions or mode: {filename}')
        return image.copy()


def remove_debris(image, boxes):
    for box in boxes:
        image.paste((0, 0, 0, 0), box)


def normalized(image, cell, pivot, source_pivot, scale=1, resample=Image.Resampling.NEAREST):
    size = tuple(round(length * scale) for length in image.size)
    scaled = image.resize(size, resample=resample)
    origin = tuple(target - round(source * scale) for target, source in zip(pivot, source_pivot))
    bounds = scaled.getchannel('A').getbbox()
    if bounds is None:
        raise ValueError('Empty source image')
    if any(
        not 1 <= start + shift < end + shift <= limit - 1
        for start, end, shift, limit in zip(bounds[:2], bounds[2:], origin, cell)
    ):
        raise ValueError(f'Visible pixels exceed target cell: {bounds}, {origin}, {cell}')
    frame = Image.new('RGBA', cell)
    frame.paste(scaled, origin)
    return frame


def hero_frames(source):
    idle = load(source, 'hero-idle.png', (48, 72))
    yield 'cav-idle-00', normalized(idle, HERO_CELL, HERO_PIVOT, (32, 71))
    running = load(source, 'hero-run.png', (288, 72))
    for index in range(6):
        frame = running.crop((index * 48, 0, (index + 1) * 48, 72))
        remove_debris(frame, RUN_DEBRIS.get(index, []))
        yield f'cav-run-{index:02}', normalized(frame, HERO_CELL, HERO_PIVOT, (25, 72))
    for index, pivot in enumerate(ATTACK_PIVOTS):
        frame = load(source, f'attack_{index:02}.png', (362, 362))
        remove_debris(frame, ATTACK_DEBRIS.get(index, []))
        yield f'cav-attack-{index:02}', normalized(
            frame, HERO_CELL, HERO_PIVOT, pivot, scale=0.225, resample=Image.Resampling.BOX,
        )


def cat_frames(source):
    idle = load(source, 'cat-idle.png', (48, 32))
    yield 'gato-idle-00', normalized(idle, CAT_CELL, CAT_PIVOT, (20, 32), scale=1.8)
    running = load(source, 'cat-run.png', (288, 32))
    for index in range(6):
        frame = running.crop((index * 48, 0, (index + 1) * 48, 32))
        remove_debris(frame, CAT_RUN_DEBRIS.get(index, []))
        yield f'gato-run-{index:02}', normalized(frame, CAT_CELL, CAT_PIVOT, (24, 30), scale=1.6)


def attack_clip(indices, ticks):
    return {
        'frames': [f'cav-attack-{index:02}' for index in indices],
        'ticks': ticks,
        'includesSwing': True,
    }


def movement_clips(prefix):
    return {
        'idle': {'frames': [f'{prefix}-idle-00']},
        'run': {
            'frames': [f'{prefix}-run-{index:02}' for index in range(6)],
            'ticksPerFrame': 5,
            'loop': True,
        },
    }


def clip_manifest():
    return {
        'caveirinha': {
            'pivot': [p / d for p, d in zip(HERO_PIVOT, HERO_CELL)],
            'scale': 1,
            'clips': {
                **movement_clips('cav'),
                'f-01': attack_clip([0, 1, 2, 3, 7], [2, 3, 3, 4, 11]),
                'f-02': attack_clip([4, 5, 6, 7], [7, 4, 6, 4]),
                'f-03': attack_clip([1, 2, 5, 6, 7], [7, 6, 5, 12, 6]),
                'd-01': attack_clip([8, 9, 10, 11], [2, 2, 3, 8]),
            },
        },
        'gato': {
            'pivot': [p / d for p, d in zip(CAT_PIVOT, CAT_CELL)],
            'scale': 1,
            'clips': movement_clips('gato'),
        },
    }


def pack(frames):
    x, y, row_height = GAP, GAP, 0
    placements = []
    for name, image in frames:
        width, height = image.size
        if x + width + GAP > ATLAS_WIDTH:
            x = GAP
            y += row_height + GAP
            row_height = 0
        placements.append((name, image, x, y))
        x += width + GAP
        row_height = max(row_height, height)

    atlas = Image.new('RGBA', (ATLAS_WIDTH, y + row_height + GAP))
    entries = {}
    for name, image, x, y in placements:
        width, height = image.size
        atlas.paste(image, (x, y))
        entries[name] = {
            'frame': {'x': x, 'y': y, 'w': width, 'h': height},
            'rotated': False,
            'trimmed': False,
            'spriteSourceSize': {'x': 0, 'y': 0, 'w': width, 'h': height},
            'sourceSize': {'w': width, 'h': height},
        }
    return atlas, entries


def write_json(path, data):
    path.write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('assets', type=Path, help='The extracted assets/ directory from Alfa 0.4')
    parser.add_argument('--out', type=Path, default=Path(__file__).resolve().parent / 'assets' / 'originals')
    args = parser.parse_args()

    atlas, entries = pack([*hero_frames(args.assets), *cat_frames(args.assets)])
    clips = clip_manifest()
    referenced = {
        frame for family in clips.values() for clip in family['clips'].values() for frame in clip['frames']
    }
    if referenced != entries.keys():
        raise ValueError('Frame names do not match the animation manifest')

    args.out.mkdir(parents=True, exist_ok=True)
    atlas.save(args.out / 'actors.webp', format='WEBP', lossless=True, method=6, exact=True)
    write_json(args.out / 'actors.json', {
        'frames': entries,
        'meta': {
            'image': 'actors.webp',
            'format': 'RGBA8888',
            'size': {'w': atlas.width, 'h': atlas.height},
            'scale': 1,
        },
    })
    write_json(args.out / 'clips.json', clips)
    print(f'{len(entries)} frames · {atlas.width}×{atlas.height} · {args.out}')


if __name__ == '__main__':
    main()
