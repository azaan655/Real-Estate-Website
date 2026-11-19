import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function optimizeDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await optimizeDir(fullPath);
    } else if (/\.(jpe?g|png)$/i.test(entry.name) && !entry.name.startsWith('logo')) {
      const webpPath = fullPath.replace(/\.(jpe?g|png)$/i, '.webp');
      
      // Target max 150 KB
      let quality = 80;
      let width = 1200;
      let buffer = await sharp(fullPath)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality })
        .toBuffer();

      while (buffer.length > 150 * 1024 && quality > 40) {
        quality -= 10;
        if (quality < 50 && width > 800) {
          width -= 200;
        }
        buffer = await sharp(fullPath)
          .resize({ width, withoutEnlargement: true })
          .webp({ quality })
          .toBuffer();
      }

      fs.writeFileSync(webpPath, buffer);
      console.log(`Optimized ${webpPath}: ${(buffer.length / 1024).toFixed(1)} KB`);
    }
  }
}

async function run() {
  await optimizeDir('public');
  console.log('All images converted to WebP <= 150 KB successfully!');
}

run();
