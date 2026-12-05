#!/usr/bin/env python3
"""Pack the provisional ImageGen sheets for the scythe dive and finisher."""

import argparse
import json
from pathlib import Path

from PIL import Image


CELL = (112, 96)
PIVOT = (56, 78)
SCALE = 0.156
SHEETS = {
    'dive': {
        'id': 'f-06',
        'anchors': [(246, 450), (729, 409), (1194, 397), (223, 952), (726, 952), (1230, 956)],
        'offsets': [-7, -5, 0, 0, 0, 0],
        'ticks': [4, 5, 16, 5, 5, 6],
    },
    'finisher': {
        'id': 'f-10',
        'anchors': [(267, 468), (743, 468), (1220, 468), (254, 959), (745, 958), (1251, 960)],
        'offsets': [0] * 6,
        'ticks': [4, 4, 3, 5, 5, 5],
    },
}


def normalize(image, box, anchor, y_offset):
    frame = image.crop(box)
    frame.putalpha(frame.getchannel('A').point(lambda value: 0 if value < 40 else value))
    bounds = frame.getchannel('A').getbbox()
    if not bounds or any(n <= 0 for n in bounds[:2]) or bounds[2] >= frame.width or bounds[3] >= frame.height:
        raise ValueError(f'Source pose exceeds crop: {box}, {bounds}')
    pose = frame.crop(bounds)
    pose = pose.resize(tuple(round(n * SCALE) for n in pose.size), Image.Resampling.BOX)
    x = PIVOT[0] - round((anchor[0] - box[0] - bounds[0]) * SCALE)
    y = PIVOT[1] - round((anchor[1] - box[1] - bounds[1]) * SCALE) + y_offset
    if x < 1 or y < 1 or x + pose.width >= CELL[0] or y + pose.height >= CELL[1]:
        raise ValueError(f'Sprite outside atlas cell: {pose.size}, {(x, y)}')
    result = Image.new('RGBA', CELL)
    result.paste(pose, (x, y))
    return result


def pack(sources, out):
    width, height = CELL
    gap = 2
    atlas = Image.new('RGBA', (6 * (width + gap) + gap, 2 * (height + gap) + gap))
    frames = {}
    clips = {}
    for row, (name, settings) in enumerate(SHEETS.items()):
        with Image.open(sources[name]) as image:
            if image.size != (1536, 1024):
                raise ValueError(f'Unexpected ImageGen source size: {image.size}')
            raw = image.convert('RGBA')
        identifiers = []
        for index, (anchor, offset) in enumerate(zip(settings['anchors'], settings['offsets'])):
            x, y = index % 3, index // 3
            edges = (0, 512, 960, 1536) if name == 'dive' and y == 0 else (0, 512, 1024, 1536)
            pose = normalize(raw, (edges[x], y * 512, edges[x + 1], (y + 1) * 512), anchor, offset)
            slot = (gap + index * (width + gap), gap + row * (height + gap))
            atlas.paste(pose, slot)
            frame_id = f'cav-v4-{name}-{index:02}'
            identifiers.append(frame_id)
            frames[frame_id] = {
                'frame': dict(x=slot[0], y=slot[1], w=width, h=height),
                'rotated': False,
                'trimmed': False,
                'sourceSize': dict(w=width, h=height),
                'spriteSourceSize': dict(x=0, y=0, w=width, h=height),
            }
        clips[settings['id']] = {'frames': identifiers, 'ticks': settings['ticks'], 'includesSwing': True}

    out.mkdir(parents=True, exist_ok=True)
    atlas.save(out / 'v4-scythe.webp', lossless=True, exact=True, method=6)
    for filename, data in [
        ('v4-scythe.json', {'frames': frames, 'meta': {
            'image': 'v4-scythe.webp', 'format': 'RGBA8888',
            'size': dict(w=atlas.width, h=atlas.height), 'scale': 1,
        }}),
        ('v4-scythe-clips.json', {'caveirinha': {
            'pivot': [p / dimension for p, dimension in zip(PIVOT, CELL)], 'scale': 1, 'clips': clips,
        }}),
    ]:
        (out / filename).write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')
    print(f'{len(frames)} frames · {atlas.width}×{atlas.height} · {out}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('dive', type=Path)
    parser.add_argument('finisher', type=Path)
    parser.add_argument('--out', type=Path, default=Path(__file__).resolve().parent / 'assets' / 'originals')
    args = parser.parse_args()
    pack({'dive': args.dive, 'finisher': args.finisher}, args.out)
