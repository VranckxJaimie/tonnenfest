// Generates the favicon, app icons and social image in public/ from the logo and the tent photo.
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const logo = 'src/assets/logos/tonnenfest-logo.png';
const tent = 'src/assets/photos/tent.jpg';
const navy = '#0B1A30';

const badge = (size) =>
  sharp(logo).trim().resize(size, size, { fit: 'contain', background: '#0000' }).png().toBuffer();

async function appIcon(size, logoSize, file) {
  await sharp({ create: { width: size, height: size, channels: 4, background: navy } })
    .composite([{ input: await badge(logoSize) }])
    .png({ palette: true })
    .toFile(`public/${file}`);
}

// An .ico file is a 22-byte header followed by a PNG.
const png = await badge(32);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // number of images
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt16LE(1, 10); // colour planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18); // where the PNG starts
await writeFile('public/favicon.ico', Buffer.concat([header, png]));

await sharp(await badge(192)).png({ palette: true }).toFile('public/icon-192.png');
await appIcon(180, 164, 'apple-touch-icon.png');
await appIcon(512, 400, 'icon-512.png');

const shade = Buffer.from(
  `<svg width="1200" height="630"><rect width="1200" height="630" fill="${navy}" opacity=".5"/></svg>`,
);
await sharp(tent)
  .resize(1200, 630)
  .composite([{ input: shade }, { input: await badge(560) }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile('public/og-image.jpg');
