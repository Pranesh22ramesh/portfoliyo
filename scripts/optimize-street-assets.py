"""Prune unused clips and repack the licensed GLB files for the street."""
from io import BytesIO
import json
from pathlib import Path
import struct

from PIL import Image


ROOT = Path(__file__).resolve().parents[1] / 'public' / 'world' / 'street'
CLIPS = {'idle', 'idle_neutral', 'walk', 'run', 'interact', 'wave', 'sitting', 'idle_eating'}


def repack(path):
    source = path.read_bytes()
    json_length, = struct.unpack_from('<I', source, 12)
    document = json.loads(source[20:20 + json_length])
    binary = source[28 + json_length:]
    if 'animations' in document:
        document['animations'] = [clip for clip in document['animations']
            if clip['name'].split('|')[-1].lower().removeprefix('man_') in CLIPS]
    references = []
    for mesh in document['meshes']:
        for primitive in mesh['primitives']:
            references.extend((primitive['attributes'], key) for key in primitive['attributes'])
            if 'indices' in primitive:
                references.append((primitive, 'indices'))
    for skin in document.get('skins', []):
        if 'inverseBindMatrices' in skin:
            references.append((skin, 'inverseBindMatrices'))
    for clip in document.get('animations', []):
        for sampler in clip['samplers']:
            references.extend((sampler, key) for key in ('input', 'output'))
    accessors = sorted({obj[key] for obj, key in references})
    remap = {old: new for new, old in enumerate(accessors)}
    for obj, key in references:
        obj[key] = remap[obj[key]]
    document['accessors'] = [document['accessors'][old] for old in accessors]
    image_views = {image['bufferView']: image for image in document.get('images', [])}
    view_users = [*document['accessors'], *document.get('images', [])]
    used_views = sorted({obj['bufferView'] for obj in view_users if 'bufferView' in obj})
    views = []
    packed = bytearray()
    for old in used_views:
        view = document['bufferViews'][old].copy()
        start = view.get('byteOffset', 0)
        payload = binary[start:start + view['byteLength']]
        if old in image_views:
            image = Image.open(BytesIO(payload))
            image.thumbnail((512, 512), Image.Resampling.LANCZOS)
            out = BytesIO()
            if 'A' in image.getbands():
                image.save(out, 'PNG', optimize=True)
                image_views[old]['mimeType'] = 'image/png'
            else:
                image.convert('RGB').save(out, 'JPEG', quality=84, subsampling=0)
                image_views[old]['mimeType'] = 'image/jpeg'
            payload = out.getvalue()
        view.update(byteOffset=len(packed), byteLength=len(payload))
        packed.extend(payload)
        packed.extend(b'\0' * (-len(packed) % 4))
        views.append(view)
    remap = {old: new for new, old in enumerate(used_views)}
    for obj in view_users:
        if 'bufferView' in obj:
            obj['bufferView'] = remap[obj['bufferView']]
    document['bufferViews'] = views
    document['buffers'][0]['byteLength'] = len(packed)
    header = json.dumps(document, separators=(',', ':')).encode()
    header += b' ' * (-len(header) % 4)
    path.write_bytes(struct.pack('<4sIIII', b'glTF', 2, 28 + len(header) + len(packed), len(header), 0x4e4f534a)
        + header + struct.pack('<II', len(packed), 0x004e4942) + packed)
    print(f'{path.name}: {len(source):,} → {path.stat().st_size:,} bytes')


if __name__ == '__main__':
    for file in sorted(ROOT.glob('*.glb')):
        repack(file)
    for file in ROOT.glob('asphalt-*.jpg'):
        with Image.open(file) as image:
            image.thumbnail((512, 512), Image.Resampling.LANCZOS)
            image.save(file, quality=84, subsampling=0, optimize=True)
