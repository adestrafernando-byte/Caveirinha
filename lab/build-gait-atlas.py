"""Pack the 4×3 Caveirinha running test sheet into a Phaser atlas."""

import argparse
import json
from pathlib import Path

from PIL import Image


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sheet', type=Path)
    parser.add_argument('--out', type=Path, default=Path(__file__).parent / 'assets/originals')
    args = parser.parse_args()
    with Image.open(args.sheet) as source:
        image = source.convert('RGBA')
    width, height = 456, 294
    atlas = Image.new('RGBA', (width, height))
    frames = {}
    for index, lift in enumerate([0, 1, 0, 2, 6, 3, 0, 1, 0, 2, 6, 3]):
        col, row = index % 4, index // 4
        crop = image.crop((col * image.width // 4, row * image.height // 3,
                           (col + 1) * image.width // 4, (row + 1) * image.height // 3))
        alpha = crop.getchannel('A').point(lambda value: 0 if value < 72 else value)
        bounds = alpha.getbbox()
        if not bounds:
            raise ValueError(f'Empty gait frame {index}')
        crop.putalpha(alpha)
        sprite = crop.crop(bounds)
        sprite = sprite.resize(tuple(round(value * .195) for value in sprite.size), Image.Resampling.BOX)
        cell_x, cell_y = col * 114 + 1, row * 98 + 1
        x, y = 56 - round(sprite.width * .57), 78 - sprite.height - lift
        if min(x, y) < 1 or x + sprite.width >= 112 or y + sprite.height >= 96:
            raise ValueError(f'Gait frame {index} extends beyond its cell')
        atlas.paste(sprite, (cell_x + x, cell_y + y))
        frames[f'cav-gait-{index:02}'] = {
            'frame': {'x': cell_x, 'y': cell_y, 'w': 112, 'h': 96}, 'rotated': False, 'trimmed': False,
            'sourceSize': {'w': 112, 'h': 96}, 'spriteSourceSize': {'x': 0, 'y': 0, 'w': 112, 'h': 96},
        }
    args.out.mkdir(parents=True, exist_ok=True)
    atlas.save(args.out / 'gait.webp', format='WEBP', lossless=True, exact=True, method=6)
    meta = {'image': 'gait.webp', 'format': 'RGBA8888', 'size': {'w': width, 'h': height}, 'scale': 1}
    for name, data in [
        ('gait.json', {'frames': frames, 'meta': meta}),
        ('gait-clips.json', {'caveirinha': {'pivot': [0.5, 0.8125], 'scale': 1, 'clips': {
            'run': {'frames': list(frames), 'ticksPerFrame': 2, 'loop': True},
        }}}),
    ]:
        (args.out / name).write_text(json.dumps(data, indent=2) + '\n')


if __name__ == '__main__':
    main()
