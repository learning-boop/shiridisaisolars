import numpy as np
def read_hdr(path):
    data = open(path, 'rb').read()
    i = 0; header = []
    while True:
        j = data.index(b'\n', i); line = data[i:j]; i = j + 1
        if line == b'': break
        header.append(line)
    j = data.index(b'\n', i); res = data[i:j].split(); i = j + 1
    h, w = int(res[1]), int(res[3])
    img = np.zeros((h, w, 4), np.uint8)
    buf = memoryview(data)
    for y in range(h):
        if buf[i] == 2 and buf[i+1] == 2:
            i += 4
            for c in range(4):
                x = 0
                row = img[y, :, c]
                while x < w:
                    n = buf[i]; i += 1
                    if n > 128:
                        n -= 128; row[x:x+n] = buf[i]; i += 1
                    else:
                        row[x:x+n] = np.frombuffer(buf[i:i+n], np.uint8); i += n
                    x += n
        else:
            img[y] = np.frombuffer(buf[i:i+w*4], np.uint8).reshape(w, 4); i += w*4
    e = img[..., 3].astype(np.int32)
    f = np.where(e > 0, np.ldexp(1.0, e - 136), 0.0)
    return (img[..., :3].astype(np.float32) * f[..., None]).astype(np.float32)
def tonemap(rgb, exposure=1.0):
    x = rgb * exposure
    a, b, c, d, e = 2.51, 0.03, 2.43, 0.59, 0.14
    y = np.clip((x*(a*x+b))/(x*(c*x+d)+e), 0, 1)
    return (np.power(y, 1/2.2) * 255).astype(np.uint8)
def write_hdr(path, rgb):
    h, w, _ = rgb.shape
    m = rgb.max(axis=2)
    mant, ex = np.frexp(np.maximum(m, 1e-32))
    scale = np.where(m > 1e-32, mant * 256.0 / np.maximum(m, 1e-32), 0)
    out = np.zeros((h, w, 4), np.uint8)
    out[..., :3] = np.clip(rgb * scale[..., None], 0, 255).astype(np.uint8)
    out[..., 3] = np.where(m > 1e-32, ex + 128, 0).astype(np.uint8)
    with open(path, 'wb') as fh:
        fh.write(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n' + f'-Y {h} +X {w}\n'.encode())
        fh.write(out.tobytes())
def sun_dir(rgb):
    h, w, _ = rgb.shape
    lum = rgb.mean(axis=2); y, x = np.unravel_index(np.argmax(lum), lum.shape)
    phi = (x + 0.5) / w * 2 * np.pi; theta = (y + 0.5) / h * np.pi
    return float(np.degrees(np.pi/2 - theta)), float(np.degrees(phi)), (int(x), int(y)), float(lum.max())
