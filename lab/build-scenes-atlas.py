#!/usr/bin/env python3
"""Recover the Alfa's girl, Shadow and Golem in a separate Phaser atlas."""

import argparse
import json
from pathlib import Path

from PIL import Image, ImageDraw


CELL = (112, 96)
PIVOT = (56, 80)
SHADOW_OUTLINE = [
    (191, 3), (236, 5), (237, 70), (227, 101), (230, 137), (246, 159),
    (255, 181), (280, 215), (275, 263), (257, 297), (254, 338), (230, 360),
    (220, 384), (116, 383), (92, 352), (101, 309), (99, 268), (78, 253),
    (69, 204), (81, 178), (89, 129), (110, 111), (112, 89), (133, 61),
    (169, 42), (181, 22),
]


def clear_background(image, shadow):
    rgba = image.copy()
    outline = Image.new('1', image.size, 1)
    if shadow:
        outline = Image.new('1', image.size, 0)
        ImageDraw.Draw(outline).polygon(SHADOW_OUTLINE, fill=1)
    pixels = rgba.load()
    allowed = outline.load()
    for y in range(rgba.height):
        for x in range(rgba.width):
            r, g, b, alpha = pixels[x, y]
            blue = b >= r + (9 if shadow else 7) and g >= r + 3 and b >= g + 4
            threshold = 30 if shadow else 23
            if not allowed[x, y] or (blue and b >= threshold):
                pixels[x, y] = (0, 0, 0, 0)
            elif alpha < 64:
                pixels[x, y] = (0, 0, 0, 0)
    return rgba


def normalize(image, source_pivot, scale, x_scale=1, y_scale=1, lean=0):
    scaled = image.resize(
        (round(image.width * scale * x_scale), round(image.height * scale * y_scale)),
        Image.Resampling.BOX,
    )
    x = PIVOT[0] - round(source_pivot[0] * scale * x_scale) + lean
    y = PIVOT[1] - round(source_pivot[1] * scale * y_scale)
    result = Image.new('RGBA', CELL)
    result.paste(scaled, (x, y))
    bounds = result.getchannel('A').getbbox()
    if not bounds or bounds[0] == 0 or bounds[1] == 0 or bounds[2] == CELL[0] or bounds[3] == CELL[1]:
        raise ValueError(f'Sprite extends beyond the cell: {bounds}')
    return result


def enemy_poses(source, filename, pivot, scale, prefix):
    with Image.open(source / filename) as image:
        art = clear_background(image.convert('RGBA'), shadow=prefix == 'sombra')
    for name, sx, sy, offset in [
        ('idle', 1, 1, 0), ('walk', 0.98, 0.97, 1), ('prepare', 1.0, 0.93, -2),
        ('contact', 1.04, 0.99, 4), ('hurt', 1.02, 0.95, -2),
    ]:
        yield f'{prefix}-{name}', normalize(art, pivot, scale, sx, sy, offset)


def girl_poses(source):
    # The guide line and stray head from the next cell sit below the feet.
    for index, x in enumerate([217, 197, 181, 174]):
        with Image.open(source / f'girl_{index:02}.png') as image:
            frame = image.convert('RGBA').crop((0, 0, 362, 328))
        frame.paste((0, 0, 0, 0), (47, 321, 122, 328))
        yield f'garota-andar-{index:02}', normalize(frame, (x, 326), 0.135)


def enemy_clips(prefix):
    return {
        'idle': {'frames': [f'{prefix}-idle']},
        'walk': {'frames': [f'{prefix}-idle', f'{prefix}-walk'], 'ticks': [7, 7], 'loop': True},
        'telegraph': {'frames': [f'{prefix}-prepare']},
        'attack': {'frames': [f'{prefix}-contact']},
        'recover': {'frames': [f'{prefix}-prepare', f'{prefix}-idle'], 'ticks': [5, 5]},
        'hurt': {'frames': [f'{prefix}-hurt', f'{prefix}-idle'], 'ticks': [5, 5]},
        'airborne': {'frames': [f'{prefix}-hurt']},
    }


def build(source, out):
    frames = [
        *enemy_poses(source, 'shadow.png', (171, 377), 0.163, 'sombra'),
        *enemy_poses(source, 'golem.png', (203, 368), 0.196, 'golem'),
        *girl_poses(source),
    ]
    width, height = CELL
    row_size, gap = 7, 2
    columns = row_size
    rows = (len(frames) + columns - 1) // columns
    atlas = Image.new('RGBA', (columns * (width + gap) + gap, rows * (height + gap) + gap))
    entries = {}
    for index, (name, frame) in enumerate(frames):
        x, y = index % columns * (width + gap) + gap, index // columns * (height + gap) + gap
        atlas.paste(frame, (x, y))
        entries[name] = {
            'frame': {'x': x, 'y': y, 'w': width, 'h': height},
            'rotated': False,
            'trimmed': False,
            'spriteSourceSize': {'x': 0, 'y': 0, 'w': width, 'h': height},
            'sourceSize': {'w': width, 'h': height},
        }
    walk = {'frames': [f'garota-andar-{index:02}' for index in range(4)], 'ticksPerFrame': 7, 'loop': True}
    families = {
        'garota': {'idle': {'frames': ['garota-andar-03']}, 'run': walk, 'walk': walk},
        'sombra': enemy_clips('sombra'),
        'golem': enemy_clips('golem'),
    }
    clips = {
        name: {'pivot': [p / d for p, d in zip(PIVOT, CELL)], 'scale': 1, 'clips': clips}
        for name, clips in families.items()
    }
    referenced = {frame for family in families.values() for clip in family.values() for frame in clip['frames']}
    if referenced != entries.keys():
        raise ValueError('Frame names do not match the scene manifest')

    out.mkdir(parents=True, exist_ok=True)
    atlas.save(out / 'scenes.webp', format='WEBP', lossless=True, method=6, exact=True)
    for name, data in [
        ('scenes.json', {
            'frames': entries,
            'meta': {'image': 'scenes.webp', 'format': 'RGBA8888',
                     'size': {'w': atlas.width, 'h': atlas.height}, 'scale': 1},
        }),
        ('scenes-clips.json', clips),
    ]:
        (out / name).write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')
    print(f'{len(entries)} frames · {atlas.width}×{atlas.height} · {out}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('assets', type=Path, help='The extracted assets/ directory from Alfa 0.4')
    parser.add_argument('--out', type=Path, default=Path(__file__).resolve().parent / 'assets' / 'originals')
    args = parser.parse_args()
    build(args.assets, args.out)
