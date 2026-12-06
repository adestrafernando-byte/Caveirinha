"""Pack the V6 Demônio da Fenda animation sheet for Phaser."""

import argparse
import json
from pathlib import Path

from PIL import Image


CELL = (208, 112)
PIVOT = (56, 90)
SCALE = 0.27
SLOTS = [
    ('idle', (0, 0, 360, 355), (154, 325)),
    ('walk', (360, 0, 690, 355), (505, 325)),
    ('lash-prepare', (690, 0, 987, 355), (824, 327)),
    ('lash-contact', (987, 0, 1448, 355), (1168, 326)),
    ('pounce-prepare', (0, 355, 315, 724), (150, 656)),
    ('pounce-contact', (315, 355, 718, 724), (450, 654)),
    ('sweep-prepare', (718, 355, 1027, 724), (841, 657)),
    ('sweep-contact', (1027, 355, 1448, 724), (1186, 655)),
    ('retract', (0, 724, 360, 1086), (151, 1017)),
    ('hurt', (360, 724, 690, 1086), (506, 1014)),
    ('yield', (690, 724, 1043, 1086), (866, 1016)),
    ('recover', (1043, 724, 1448, 1086), (1212, 1014)),
]


def place(result, source, crop, anchor, target_right=None):
    part = source.crop(crop)
    ink = part.getchannel('A').getbbox()
    if ink is None:
        raise ValueError(f'Empty crop: {crop}')
    pose = part.crop(ink)
    x = PIVOT[0] + round((crop[0] + ink[0] - anchor[0]) * SCALE)
    y = PIVOT[1] + round((crop[1] + ink[1] - anchor[1]) * SCALE)
    w = round(pose.width * SCALE) if target_right is None else target_right - x
    h = round(pose.height * SCALE)
    if not (1 <= x < x + w < CELL[0] and 1 <= y < y + h < CELL[1]):
        raise ValueError(f'Sprite exceeds atlas cell: {crop}, {(x, y, w, h)}')
    result.alpha_composite(pose.resize((w, h), Image.Resampling.BOX), (x, y))


def frame(source, name, crop, anchor):
    result = Image.new('RGBA', CELL)
    reach = {'lash-contact': 145, 'sweep-contact': 135}.get(name)
    if reach is None:
        place(result, source, crop, anchor)
    else:
        # The outline at x=1315 has only the tongue. Matching its extension to
        # the hitbox preserves the body and prevents invisible contact.
        split = 1315
        place(result, source, (crop[0], crop[1], split, crop[3]), anchor)
        place(result, source, (split, crop[1], crop[2], crop[3]), anchor, PIVOT[0] + reach)
    return result


def clip(names, ticks=None, *, loop=False, swing=False):
    result = {'frames': [f'demonio-{name}' for name in names]}
    if ticks:
        result['ticks'] = ticks
    if loop:
        result['loop'] = True
    if swing:
        result['includesSwing'] = True
    return result


def clips():
    result = {
        'idle': clip(['idle']),
        'walk': clip(['walk', 'recover'], [7, 7], loop=True),
        'hurt': clip(['hurt', 'recover'], [6, 8]),
        'airborne': clip(['hurt']),
        'yield': clip(['yield']),
        'recover': clip(['retract', 'recover', 'idle'], [9, 10, 12]),
    }
    for name, active in [('lash', 7), ('pounce', 10), ('sweep', 8)]:
        result[f'demon-{name}:telegraph'] = clip(['idle', f'{name}-prepare'], [4, 30])
        result[f'demon-{name}:attack'] = clip([f'{name}-contact'], [active], swing=name != 'pounce')
    return result


def pack(input_file, output):
    with Image.open(input_file) as image:
        source = image.convert('RGBA')
    if source.size != (1448, 1086):
        raise ValueError(f'Unexpected source size: {source.size}')
    source.putalpha(source.getchannel('A').point(lambda alpha: 0 if alpha < 40 else alpha))
    width, height = CELL
    gap = 2
    atlas = Image.new('RGBA', (6 * (width + gap) + gap, 2 * (height + gap) + gap))
    frames = {}
    for index, (name, crop, anchor) in enumerate(SLOTS):
        x = gap + index % 6 * (width + gap)
        y = gap + index // 6 * (height + gap)
        atlas.paste(frame(source, name, crop, anchor), (x, y))
        frames[f'demonio-{name}'] = {
            'frame': dict(x=x, y=y, w=width, h=height),
            'rotated': False, 'trimmed': False,
            'sourceSize': dict(w=width, h=height),
            'spriteSourceSize': dict(x=0, y=0, w=width, h=height),
        }

    animations = clips()
    if {name for animation in animations.values() for name in animation['frames']} != frames.keys():
        raise ValueError('An atlas frame is missing or unused')
    output.mkdir(parents=True, exist_ok=True)
    atlas.save(output / 'v6-demon.webp', lossless=True, exact=True, method=6)
    for filename, data in [
        ('v6-demon.json', {'frames': frames, 'meta': {
            'image': 'v6-demon.webp', 'format': 'RGBA8888',
            'size': dict(w=atlas.width, h=atlas.height), 'scale': 1,
        }}),
        ('v6-demon-clips.json', {'demonio': {
            'pivot': [p / d for p, d in zip(PIVOT, CELL)], 'scale': 1, 'clips': animations,
        }}),
    ]:
        (output / filename).write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')
    print(f'{len(frames)} frames · {atlas.width}×{atlas.height} · {output}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sheet', type=Path)
    parser.add_argument('--out', type=Path, default=Path(__file__).resolve().parent / 'assets' / 'originals')
    args = parser.parse_args()
    pack(args.sheet, args.out)
