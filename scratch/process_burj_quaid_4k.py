import struct
import zlib

def process():
    print("Reading /tmp/bq_raw.bmp...")
    with open('/tmp/bq_raw.bmp', 'rb') as f:
        data = f.read()

    offset = struct.unpack('<I', data[10:14])[0]
    w, h = 1024, 576
    row_len = (w * 3 + 3) & ~3
    pixels = data[offset:]

    x1, x2 = 350, 772
    y1, y2 = 12, 444
    cw = x2 - x1  # 422
    ch = y2 - y1  # 432

    crop_rgba = []
    # BMP is stored bottom-up: row y_bmp = 0 is the bottom, y_bmp = h - 1 is the top
    # In the original image: y_top = 0 is top of image, y_top = 575 is bottom of image
    # Therefore: y_bmp = (h - 1) - y_top
    # When outputting to PNG: row 0 of PNG must correspond to y_top = y1 (the roof)
    for cy in range(ch):
        y_top = y1 + cy
        y_bmp = (h - 1) - y_top
        row = []
        for cx in range(cw):
            orig_x = x1 + cx
            orig_idx = y_bmp * row_len + orig_x * 3
            b = pixels[orig_idx]
            g = pixels[orig_idx+1]
            r = pixels[orig_idx+2]

            is_outside = False
            if cy < 16:
                is_outside = True
            elif cy < 75 and cx < 220:
                is_outside = True
            elif cy < 225 and cx < 84:
                is_outside = True
            elif cy < 290 and cx < 18:
                is_outside = True
            elif cy < 120 and cx > 365:
                is_outside = True
            elif cy < 290 and cx > 370:
                is_outside = True

            lum = int(0.299 * r + 0.587 * g + 0.114 * b)
            alpha = 255

            if is_outside:
                if lum < 32:
                    alpha = 0
                elif lum < 52:
                    alpha = int((lum - 32) / 20.0 * 255)
            
            # Base of podium fade
            if cy > ch - 6:
                fade = (ch - 1 - cy) / 6.0
                alpha = int(alpha * fade)

            row.append((r, g, b, alpha))
        crop_rgba.append(row)

    scale = 4
    uw = cw * scale
    uh = ch * scale

    upscaled = bytearray(uw * uh * 4)

    for uy in range(uh):
        sy = uy / scale
        y0 = int(sy)
        y1_idx = min(y0 + 1, ch - 1)
        fy = sy - y0

        for ux in range(uw):
            sx = ux / scale
            x0 = int(sx)
            x1_idx = min(x0 + 1, cw - 1)
            fx = sx - x0

            p00 = crop_rgba[y0][x0]
            p10 = crop_rgba[y0][x1_idx]
            p01 = crop_rgba[y1_idx][x0]
            p11 = crop_rgba[y1_idx][x1_idx]

            w00 = (1.0 - fx) * (1.0 - fy)
            w10 = fx * (1.0 - fy)
            w01 = (1.0 - fx) * fy
            w11 = fx * fy

            r = p00[0]*w00 + p10[0]*w10 + p01[0]*w01 + p11[0]*w11
            g = p00[1]*w00 + p10[1]*w10 + p01[1]*w01 + p11[1]*w11
            b = p00[2]*w00 + p10[2]*w10 + p01[2]*w01 + p11[2]*w11
            a = p00[3]*w00 + p10[3]*w10 + p01[3]*w01 + p11[3]*w11

            idx = (uy * uw + ux) * 4
            upscaled[idx] = min(255, max(0, int(r)))
            upscaled[idx+1] = min(255, max(0, int(g)))
            upscaled[idx+2] = min(255, max(0, int(b)))
            upscaled[idx+3] = min(255, max(0, int(a)))

    sharpened = bytearray(len(upscaled))
    sharpened[:] = upscaled

    stride = uw * 4
    for y in range(1, uh - 1):
        for x in range(1, uw - 1):
            idx = y * stride + x * 4
            a = upscaled[idx + 3]
            if a > 30:
                for c in range(3):
                    center = upscaled[idx + c]
                    up = upscaled[idx - stride + c]
                    down = upscaled[idx + stride + c]
                    left = upscaled[idx - 4 + c]
                    right = upscaled[idx + 4 + c]
                    sharp_val = center * 1.35 - (up + down + left + right) * 0.0875
                    sharpened[idx + c] = min(255, max(0, int(sharp_val)))

    raw_data = bytearray()
    for y in range(uh):
        raw_data.append(0)
        start = y * uw * 4
        raw_data.extend(sharpened[start : start + uw * 4])

    compressed = zlib.compress(raw_data, 6)

    def chunk(tag, data_bytes):
        length = struct.pack('>I', len(data_bytes))
        crc = struct.pack('>I', zlib.crc32(tag + data_bytes) & 0xffffffff)
        return length + tag + data_bytes + crc

    header = b'\x89PNG\r\n\x1a\n'
    ihdr = struct.pack('>IIBBBBB', uw, uh, 8, 6, 0, 0, 0)
    ihdr_chunk = chunk(b'IHDR', ihdr)
    idat_chunk = chunk(b'IDAT', compressed)
    iend_chunk = chunk(b'IEND', b'')

    png_bytes = header + ihdr_chunk + idat_chunk + iend_chunk

    for out_path in ['public/projects/burj-quaid-4k.png', 'public/projects/burj-quaid-snug.png']:
        with open(out_path, 'wb') as f:
            f.write(png_bytes)

    print(f"Done: {uw}x{uh} upright image generated successfully!")

process()
