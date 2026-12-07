"""Pack the V7 Celina/Abel sprite sheet without modifying the source."""

import argparse
import json
from pathlib import Path

from PIL import Image


CELL = (64, 80)
PIVOT = (32, 68)
ROWS = {
    'celina': {
        'scale': 0.128,
        'support': [(220, 428), (655, 428), (1092, 426), (1547, 429)],
        'ticks': [8, 7, 8],
    },
    'abel': {
        'scale': 0.144,
        'support': [(213, 870), (635, 870), (1084, 870), (1538, 869)],
        'ticks': [10, 9, 10],
    },
}


def pack(source_path, destination):
    with Image.open(source_path) as image:
        source = image.convert('RGBA')
    if source.size != (1774, 887):
        raise ValueError(f'Unexpected sheet size: {source.size}')
    source.putalpha(source.getchannel('A').point(lambda alpha: 0 if alpha < 40 else alpha))
    width, height = CELL
    gap = 2
    atlas = Image.new('RGBA', (4 * (width + gap) + gap, 2 * (height + gap) + gap))
    frames, families = {}, {}
    for row, (kind, entry) in enumerate(ROWS.items()):
        names = []
        for col, (anchor_x, anchor_y) in enumerate(entry['support']):
            left, top = col * source.width // 4, row * source.height // 2
            frame = source.crop((left, top, (col + 1) * source.width // 4, (row + 1) * source.height // 2))
            bounds = frame.getchannel('A').getbbox()
            if bounds is None or bounds[0] == 0 or bounds[1] == 0 or bounds[2] >= frame.width or bounds[3] >= frame.height:
                raise ValueError(f'Pose outside crop: {kind}, {col}, {bounds}')
            pose = frame.crop(bounds)
            scale = entry['scale']
            pose = pose.resize(tuple(round(n * scale) for n in pose.size), Image.Resampling.BOX)
            x = PIVOT[0] + round((left + bounds[0] - anchor_x) * scale)
            y = PIVOT[1] + round((top + bounds[1] - anchor_y) * scale)
            if not (0 < x < x + pose.width < width and 0 < y < y + pose.height < height):
                raise ValueError(f'Pose exceeds declared atlas cell: {kind}, {col}, {(x, y)}')
            atlas_x = gap + col * (width + gap)
            atlas_y = gap + row * (height + gap)
            atlas.paste(pose, (atlas_x + x, atlas_y + y))
            name = f'v7-{kind}-{col:02}'
            names.append(name)
            frames[name] = {
                'frame': dict(x=atlas_x, y=atlas_y, w=width, h=height),
                'rotated': False,
                'trimmed': False,
                'spriteSourceSize': dict(x=0, y=0, w=width, h=height),
                'sourceSize': dict(w=width, h=height),
            }
        walk = {'frames': names[1:], 'ticks': entry['ticks'], 'loop': True}
        families[kind] = {
            'pivot': [p / size for p, size in zip(PIVOT, CELL)],
            'scale': 1,
            'clips': {'idle': {'frames': names[:1]}, 'walk': walk, 'run': walk, 'follow': walk},
        }
    destination.mkdir(parents=True, exist_ok=True)
    atlas.save(destination / 'v7-spirits.webp', lossless=True, exact=True, method=6)
    for name, data in [
        ('v7-spirits.json', {'frames': frames, 'meta': {
            'image': 'v7-spirits.webp', 'format': 'RGBA8888',
            'size': dict(w=atlas.width, h=atlas.height), 'scale': 1,
        }}),
        ('v7-spirits-clips.json', families),
    ]:
        (destination / name).write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')
    print(f'{len(frames)} poses · {atlas.width}×{atlas.height} · {destination}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sheet', type=Path)
    parser.add_argument('--out', type=Path, default=Path(__file__).resolve().parent / 'assets' / 'originals')
    args = parser.parse_args()
    pack(args.sheet, args.out)
