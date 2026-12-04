const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const PUBLIC_DIR = path.resolve(__dirname, '../public');
const SVG_PATH = path.join(PUBLIC_DIR, 'favicon.svg');

/**
 * Encode raw RGBA pixels (top-down) into a 32-bit BGRA ICO DIB frame
 * (BITMAPINFOHEADER + bottom-up BGRA XOR mask + 1-bpp AND mask).
 * Universal ICO format supported by all legacy and modern decoders.
 */
function buildDibFrame(rgbaBuffer, size) {
  const headerSize = 40;
  const xorSize = size * size * 4;
  const andRowBytes = Math.ceil(size / 32) * 4;
  const andSize = andRowBytes * size;
  const dib = Buffer.alloc(headerSize + xorSize + andSize, 0);

  dib.writeUInt32LE(headerSize, 0);      // biSize
  dib.writeInt32LE(size, 4);             // biWidth
  dib.writeInt32LE(size * 2, 8);         // biHeight (XOR + AND)
  dib.writeUInt16LE(1, 12);              // biPlanes
  dib.writeUInt16LE(32, 14);             // biBitCount
  dib.writeUInt32LE(0, 16);              // biCompression (BI_RGB)
  dib.writeUInt32LE(xorSize + andSize, 20); // biSizeImage

  const xorOffset = headerSize;
  const andOffset = headerSize + xorSize;

  for (let y = 0; y < size; y++) {
    const srcRow = size - 1 - y; // DIB rows are bottom-up
    for (let x = 0; x < size; x++) {
      const srcIdx = (srcRow * size + x) * 4;
      const dstIdx = xorOffset + (y * size + x) * 4;
      const r = rgbaBuffer[srcIdx];
      const g = rgbaBuffer[srcIdx + 1];
      const b = rgbaBuffer[srcIdx + 2];
      const a = rgbaBuffer[srcIdx + 3];

      dib[dstIdx] = b;
      dib[dstIdx + 1] = g;
      dib[dstIdx + 2] = r;
      dib[dstIdx + 3] = a;

      if (a === 0) {
        const byteIdx = andOffset + y * andRowBytes + (x >> 3);
        dib[byteIdx] |= 0x80 >> (x & 7);
      }
    }
  }

  return dib;
}

/**
 * Build a standard multi-size .ico file from DIB-encoded frames.
 */
function buildIco(frames) {
  const headerSize = 6;
  const dirEntrySize = 16;
  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: 1 = icon
  header.writeUInt16LE(frames.length, 4);

  let offset = headerSize + frames.length * dirEntrySize;
  const dirEntries = [];

  for (const { size, buffer } of frames) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // color palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(buffer.length, 8); // image data size
    entry.writeUInt32LE(offset, 12); // image data offset
    dirEntries.push(entry);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...frames.map((f) => f.buffer)]);
}

async function renderPng(svgBuffer, size, { flatten = false } = {}) {
  let pipeline = sharp(svgBuffer, { density: Math.max(300, Math.round((size / 200) * 72 * 4)) })
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } });

  if (flatten) {
    pipeline = pipeline.flatten({ background: '#0A0A0F' });
  }

  return pipeline.png({ compressionLevel: 9 }).toBuffer();
}

async function renderIcoFrame(svgBuffer, size) {
  const rgba = await sharp(svgBuffer, { density: Math.max(300, Math.round((size / 200) * 72 * 4)) })
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .ensureAlpha()
    .raw()
    .toBuffer();

  return buildDibFrame(rgba, size);
}

(async () => {
  const svgBuffer = fs.readFileSync(SVG_PATH);

  const outputs = [
    { file: 'favicon-32x32.png', size: 32, flatten: false },
    { file: 'favicon-48x48.png', size: 48, flatten: false },
    { file: 'favicon-96x96.png', size: 96, flatten: false },
    { file: 'favicon-192.png', size: 192, flatten: false },
    { file: 'favicon-512.png', size: 512, flatten: false },
    { file: 'apple-touch-icon.png', size: 180, flatten: true },
  ];

  for (const { file, size, flatten } of outputs) {
    const buf = await renderPng(svgBuffer, size, { flatten });
    fs.writeFileSync(path.join(PUBLIC_DIR, file), buf);
    console.log(`Generated ${file} (${size}x${size}, ${buf.length} bytes)`);
  }

  const icoSizes = [16, 32, 48];
  const icoFrames = await Promise.all(
    icoSizes.map(async (size) => ({
      size,
      buffer: await renderIcoFrame(svgBuffer, size),
    }))
  );
  const icoBuffer = buildIco(icoFrames);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.ico'), icoBuffer);
  console.log(`Generated favicon.ico (${icoSizes.join(', ')}, ${icoBuffer.length} bytes)`);
})();
