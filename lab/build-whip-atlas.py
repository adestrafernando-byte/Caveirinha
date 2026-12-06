"""Pack Caveirinha's V6 whip poses and the per-frame procedural whip anchors."""

import argparse
import json
from pathlib import Path

from PIL import Image


CELL = (112, 96)
PIVOT = (56, 78)
SCALE = 0.16
POSES = [
    ('ready', (207, 408), (228, 211)),
    ('prepare', (647, 408), (647, 179)),
    ('strike', (1098, 408), (1171, 164)),
    ('follow', (1542, 408), (1630, 255)),
    ('air', (226, 774), (289, 581)),
    ('pull', (665, 852), (693, 652)),
    ('throw', (1098, 852), (1228, 524)),
    ('recovered', (1540, 852), (1560, 649)),
]


def clip(names, ticks=None):
    spec = {'frames': [f'cav-v6-whip-{name}' for name in names]}
    if ticks:
        spec['ticks'] = ticks
    return spec


CLIPS = {
    'idle-lingua': clip(['ready']),
    'charge-lingua': clip(['prepare', 'pull'], [3, 23]),
    'guard-lingua': clip(['pull']),
    'parry-lingua': clip(['strike', 'ready'], [3, 5]),
    'l-01': clip(['prepare', 'strike', 'follow', 'recovered'], [7, 4, 5, 5]),
    'l-02': clip(['follow', 'prepare', 'strike', 'follow', 'recovered'], [5, 4, 4, 7, 5]),
    'l-03': clip(['air'], [21]),
    'l-04': clip(['pull', 'strike', 'pull', 'ready'], [10, 5, 8, 5]),
    'l-05': clip(['pull', 'throw', 'follow', 'recovered'], [6, 4, 7, 7]),
    'l-06': clip(['pull', 'throw', 'follow', 'ready'], [8, 4, 6, 8]),
    'l-07': clip(['prepare', 'strike', 'follow', 'recovered'], [6, 4, 6, 6]),
}


def pack(source_path, out):
    with Image.open(source_path) as image:
        source = image.convert('RGBA')
    if source.size != (1774, 887):
        raise ValueError(f'Unexpected source size: {source.size}')
    source.putalpha(source.getchannel('A').point(lambda alpha: 0 if alpha < 40 else alpha))
    width, height = CELL
    gap = 2
    atlas = Image.new('RGBA', (4 * (width + gap) + gap, 2 * (height + gap) + gap))
    frames, anchors = {}, {}
    for index, (name, pivot, grip) in enumerate(POSES):
        col, row = index % 4, index // 4
        left, top = col * source.width // 4, row * source.height // 2
        frame = source.crop((left, top, (col + 1) * source.width // 4, (row + 1) * source.height // 2))
        ink = frame.getchannel('A').getbbox()
        if ink is None or ink[0] == 0 or ink[1] == 0 or ink[2] == frame.width or ink[3] == frame.height:
            raise ValueError(f'Frame outside source crop: {name}, {ink}')
        pose = frame.crop(ink)
        pose = pose.resize(tuple(round(n * SCALE) for n in pose.size), Image.Resampling.BOX)
        x = PIVOT[0] + round((left + ink[0] - pivot[0]) * SCALE)
        y = PIVOT[1] + round((top + ink[1] - pivot[1]) * SCALE)
        if not (0 < x < x + pose.width < width and 0 < y < y + pose.height < height):
            raise ValueError(f'Pose outside atlas cell: {name}')
        slot_x = gap + col * (width + gap)
        slot_y = gap + row * (height + gap)
        atlas.paste(pose, (slot_x + x, slot_y + y))
        frame_id = f'cav-v6-whip-{name}'
        anchors[frame_id] = {'whip': [round((g - p) * SCALE) for g, p in zip(grip, pivot)]}
        frames[frame_id] = {
            'frame': dict(x=slot_x, y=slot_y, w=width, h=height),
            'rotated': False, 'trimmed': False,
            'sourceSize': dict(w=width, h=height),
            'spriteSourceSize': dict(x=0, y=0, w=width, h=height),
        }
    if {frame for animation in CLIPS.values() for frame in animation['frames']} != frames.keys():
        raise ValueError('An atlas frame is missing or unused')
    out.mkdir(parents=True, exist_ok=True)
    atlas.save(out / 'v6-whip.webp', lossless=True, exact=True, method=6)
    for filename, data in [
        ('v6-whip.json', {'frames': frames, 'meta': {
            'image': 'v6-whip.webp', 'format': 'RGBA8888',
            'size': dict(w=atlas.width, h=atlas.height), 'scale': 1,
        }}),
        ('v6-whip-clips.json', {'caveirinha': {
            'pivot': [p / n for p, n in zip(PIVOT, CELL)], 'scale': 1,
            'clips': CLIPS, 'anchors': anchors,
        }}),
    ]:
        (out / filename).write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')
    print(f'{len(frames)} poses · {atlas.width}×{atlas.height} · {out}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sheet', type=Path)
    parser.add_argument('--out', type=Path, default=Path(__file__).resolve().parent / 'assets' / 'originals')
    args = parser.parse_args()
    pack(args.sheet, args.out)
