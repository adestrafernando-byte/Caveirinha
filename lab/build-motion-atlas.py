"""Pack approved motion-test sheets without modifying the source images."""

import argparse
import json
from pathlib import Path

from PIL import Image


CELL_W, CELL_H = 112, 96
PIVOT_X, PIVOT_Y = 56, 78
COLUMNS = 8
MAX_FRAMES = 22


def cell_at(sheet, columns, index):
    x, y = index % columns, index // columns
    columns_x = [round(sheet.width * i / columns) for i in range(columns + 1)]
    if sheet.width == 1774 and sheet.height == 887 and columns == 4 and y == 0:
        # Neighbouring airborne silhouettes use this wider central cell.
        columns_x = [0, 410, 905, 1350, 1774] if sheet.info.get('scythe') else columns_x
    return sheet.crop((columns_x[x], y * sheet.height // 2,
                       columns_x[x + 1], (y + 1) * sheet.height // 2))


def normalize(cell, scale, x_offset=0, foot_offset=0):
    alpha = cell.getchannel('A').point(lambda a: 0 if a < 48 else a)
    box = alpha.getbbox()
    if not box:
        raise ValueError('Empty frame')
    cell.putalpha(alpha)
    sprite = cell.crop(box)
    sprite = sprite.resize(tuple(round(n * scale) for n in sprite.size), Image.Resampling.BOX)
    frame = Image.new('RGBA', (CELL_W, CELL_H))
    x, y = PIVOT_X - sprite.width // 2 + x_offset, PIVOT_Y - sprite.height + foot_offset
    if x < 1 or y < 1 or x + sprite.width >= CELL_W or y + sprite.height >= CELL_H:
        raise ValueError(f'Sprite extends beyond its cell: {x}, {y}, {sprite.size}')
    frame.paste(sprite, (x, y))
    return frame


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('roll', type=Path)
    parser.add_argument('jump_and_dagger', type=Path)
    parser.add_argument('scythe_and_return', type=Path)
    parser.add_argument('--out', type=Path, default=Path(__file__).parent / 'assets/originals')
    args = parser.parse_args()
    roll = Image.open(args.roll).convert('RGBA')
    jump = Image.open(args.jump_and_dagger).convert('RGBA')
    weapons = Image.open(args.scythe_and_return).convert('RGBA')
    weapons.info['scythe'] = True
    clips = {}
    entries = {}
    size = (COLUMNS * (CELL_W + 2), ((MAX_FRAMES + COLUMNS - 1) // COLUMNS) * (CELL_H + 2))
    atlas = Image.new('RGBA', size)

    def add_clip(name, label, sheet, columns, indices, ticks, scale, offsets, feet=None, swing=False):
        ids = []
        for local, index in enumerate(indices):
            frame_id = f'cav-{label}-{local:02}'
            frame = normalize(cell_at(sheet, columns, index), scale, offsets[local],
                              feet[local] if feet else 0)
            n = len(entries)
            x, y = n % COLUMNS * (CELL_W + 2) + 1, n // COLUMNS * (CELL_H + 2) + 1
            atlas.paste(frame, (x, y))
            entries[frame_id] = {
                'frame': dict(x=x, y=y, w=CELL_W, h=CELL_H),
                'rotated': False, 'trimmed': False,
                'sourceSize': dict(w=CELL_W, h=CELL_H),
                'spriteSourceSize': dict(x=0, y=0, w=CELL_W, h=CELL_H),
            }
            ids.append(frame_id)
        clips[name] = {'frames': ids, 'ticks': ticks}
        if swing:
            clips[name]['includesSwing'] = True

    add_clip('dodge', 'roll', roll, 3, range(6), [3, 3, 3, 3, 3, 4], .18, [0] * 6)
    add_clip('jump', 'jump', jump, 4, [0, 1], [3, 16], .18, [0, 0])
    add_clip('fall', 'fall', jump, 4, [2], [16], .18, [0])
    add_clip('land', 'land', jump, 4, [3], [4], .18, [0])
    add_clip('d-03', 'dagger-air', jump, 4, range(4, 8), [5, 3, 4, 4], .17, [0, 13, 3, 0], swing=True)
    add_clip('f-05', 'scythe-air', weapons, 4, range(4), [7, 4, 5, 7], .16,
             [-2, 13, 9, -2], feet=[0, 0, 5, 0], swing=True)
    add_clip('d-02', 'dagger-return', weapons, 4, range(4, 8), [5, 3, 4, 6], .17,
             [0, 0, 0, 0], swing=True)
    assert len(entries) == MAX_FRAMES
    args.out.mkdir(parents=True, exist_ok=True)
    atlas.save(args.out / 'motion.webp', lossless=True, exact=True, method=6)
    for name, value in [
        ('motion.json', {'frames': entries, 'meta': {
            'image': 'motion.webp', 'format': 'RGBA8888', 'size': dict(w=size[0], h=size[1]), 'scale': 1,
        }}),
        ('motion-clips.json', {'caveirinha': {'pivot': [0.5, PIVOT_Y / CELL_H], 'scale': 1, 'clips': clips}}),
    ]:
        (args.out / name).write_text(json.dumps(value, indent=2) + '\n')


if __name__ == '__main__':
    main()
