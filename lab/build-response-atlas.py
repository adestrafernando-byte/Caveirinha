#!/usr/bin/env python3
"""Build response poses from the already-normalized original Alfa atlas."""

import argparse
import json
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parent / 'assets' / 'originals'
CELL = (112, 96)
PIVOT = (56, 78)

# source index, X scale, Y scale, lean from the anchored feet, X adjustment.
POSES = {
    'brace': (8, 1.01, 0.91, 0.08, -1),
    'guard-foice': (1, 0.93, 0.91, 0.12, -2),
    'guard-daga': (9, 0.97, 0.88, 0.09, -1),
    'parry-foice': (2, 1.0, 0.96, -0.16, 1),
    'parry-daga': (11, 1.02, 0.95, -0.13, 2),
    'hurt-in': (0, 1.06, 0.89, 0.38, -1),
    'hurt-back': (0, 0.98, 0.97, 0.30, -2),
    'hurt-out': (7, 1.02, 0.92, 0.13, -1),
    'swap-close': (8, 0.96, 0.94, -0.04, 0),
    'ready-foice': (1, 1.0, 0.95, 0.04, 0),
    'ready-daga': (9, 1.0, 0.95, -0.02, 0),
    'charge-foice': (4, 0.95, 0.9, 0.16, 0),
    'charge-daga': (9, 0.95, 0.84, 0.18, 0),
    'heavy-foice-draw': (4, 1.0, 0.91, 0.09, 0),
    'heavy-foice-cut': (5, 1.04, 0.95, -0.10, 3),
    'heavy-foice-release': (6, 1.0, 0.93, -0.08, 1),
    'heavy-daga-draw': (9, 0.96, 0.90, 0.04, -1),
    'heavy-daga-thrust': (10, 1.05, 0.95, -0.11, 2),
    'heavy-daga-release': (11, 1.0, 0.92, -0.04, 1),
    'recovered': (7, 1.0, 1.0, 0.0, 0),
}


def clip(poses, ticks, swing=False):
    spec = {'frames': [f'cav-response-{pose}' for pose in poses], 'ticks': ticks}
    if swing:
        spec['includesSwing'] = True
    return spec


CLIPS = {
    'guard-foice': clip(['brace', 'guard-foice'], [2, 8]),
    'guard-daga': clip(['brace', 'guard-daga'], [2, 8]),
    'parry-foice': clip(['parry-foice', 'guard-foice', 'brace'], [3, 2, 3]),
    'parry-daga': clip(['parry-daga', 'guard-daga', 'brace'], [3, 2, 3]),
    'hurt': clip(['hurt-in', 'hurt-back', 'hurt-out', 'recovered'], [3, 5, 5, 5]),
    'swap-foice': clip(['ready-daga', 'swap-close', 'ready-foice'], [2, 3, 4]),
    'swap-daga': clip(['ready-foice', 'swap-close', 'ready-daga'], [2, 3, 4]),
    'charge-foice': clip(['brace', 'charge-foice'], [2, 12]),
    'charge-daga': clip(['brace', 'charge-daga'], [2, 12]),
    'f-08': clip(
        ['charge-foice', 'heavy-foice-draw', 'heavy-foice-cut', 'heavy-foice-release', 'recovered'],
        [8, 5, 5, 9, 10], swing=True,
    ),
    'd-06': clip(
        ['charge-daga', 'heavy-daga-draw', 'heavy-daga-thrust', 'heavy-daga-release', 'recovered'],
        [4, 3, 4, 6, 6], swing=True,
    ),
}


def transformed(source, x_scale, y_scale, lean, x_offset):
    x, y = PIVOT
    inverse = (
        1 / x_scale, -lean / (x_scale * y_scale),
        x - (x + x_offset) / x_scale + y * lean / (x_scale * y_scale),
        0, 1 / y_scale, y - y / y_scale,
    )
    pose = source.transform(CELL, Image.Transform.AFFINE, inverse, resample=Image.Resampling.NEAREST)
    edge = pose.getchannel('A').getbbox()
    if edge is None or edge[0] < 1 or edge[1] < 1 or edge[2] >= CELL[0] or edge[3] >= CELL[1]:
        raise ValueError(f'Pose invalid or clipped: {edge}')
    return pose


def write_json(path, data):
    path.write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, default=ROOT, help='Directory with the Alfa actors atlas')
    parser.add_argument('--out', type=Path, default=ROOT, help='Directory for the response atlas')
    args = parser.parse_args()

    with Image.open(args.source / 'actors.webp') as image:
        source = image.convert('RGBA')
    entries = json.loads((args.source / 'actors.json').read_text(encoding='utf-8'))['frames']
    columns, gap = 8, 2
    width, height = CELL
    rows = (len(POSES) + columns - 1) // columns
    output = Image.new('RGBA', (columns * (width + gap) + gap, rows * (height + gap) + gap))
    frames = {}
    for index, (name, (original, *pose)) in enumerate(POSES.items()):
        reference = entries[f'cav-attack-{original:02}']['frame']
        x, y, w, h = (reference[key] for key in ('x', 'y', 'w', 'h'))
        if (w, h) != CELL:
            raise ValueError(f'Unexpected Alfa cell size: {(w, h)}')
        frame = transformed(source.crop((x, y, x + w, y + h)), *pose)
        slot_x = gap + index % columns * (width + gap)
        slot_y = gap + index // columns * (height + gap)
        output.paste(frame, (slot_x, slot_y))
        frames[f'cav-response-{name}'] = {
            'frame': {'x': slot_x, 'y': slot_y, 'w': width, 'h': height},
            'rotated': False,
            'trimmed': False,
            'spriteSourceSize': {'x': 0, 'y': 0, 'w': width, 'h': height},
            'sourceSize': {'w': width, 'h': height},
        }

    referenced = {frame for clip_spec in CLIPS.values() for frame in clip_spec['frames']}
    if referenced != frames.keys():
        raise ValueError('An atlas frame is missing or unreferenced')
    args.out.mkdir(parents=True, exist_ok=True)
    output.save(args.out / 'response.webp', format='WEBP', lossless=True, method=6, exact=True)
    write_json(args.out / 'response.json', {
        'frames': frames,
        'meta': {
            'image': 'response.webp',
            'format': 'RGBA8888',
            'size': {'w': output.width, 'h': output.height},
            'scale': 1,
        },
    })
    write_json(args.out / 'response-clips.json', {
        'caveirinha': {
            'pivot': [p / dimension for p, dimension in zip(PIVOT, CELL)],
            'scale': 1,
            'clips': CLIPS,
        },
    })
    print(f'{len(frames)} frames · {output.width}×{output.height} · {args.out}')


if __name__ == '__main__':
    main()
