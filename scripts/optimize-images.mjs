import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import { join } from 'path';

const imagesDir = './public/images';

async function optimizeImage(filePath) {
  const stats = await stat(filePath);
  const sizeInKB = stats.size / 1024;

  console.log(`Processing: ${filePath} (${sizeInKB.toFixed(2)} KB)`);

  if (filePath.endsWith('.png')) {
    // Convert PNG to WebP
    const outputPath = filePath.replace('.png', '.webp');
    await sharp(filePath)
      .webp({ quality: 85 })
      .toFile(outputPath);

    const newStats = await stat(outputPath);
    const newSizeInKB = newStats.size / 1024;
    console.log(`  ✓ Converted to WebP: ${outputPath} (${newSizeInKB.toFixed(2)} KB, saved ${(sizeInKB - newSizeInKB).toFixed(2)} KB)`);
  } else if (filePath.endsWith('.webp') && sizeInKB > 50) {
    // Optimize large WebP files
    const outputPath = filePath.replace('.webp', '-optimized.webp');
    await sharp(filePath)
      .webp({ quality: 80 })
      .toFile(outputPath);

    const newStats = await stat(outputPath);
    const newSizeInKB = newStats.size / 1024;
    console.log(`  ✓ Optimized WebP: ${outputPath} (${newSizeInKB.toFixed(2)} KB, saved ${(sizeInKB - newSizeInKB).toFixed(2)} KB)`);
  } else if (filePath.endsWith('.svg')) {
    console.log(`  ⊘ Skipping SVG (already optimized)`);
  } else {
    console.log(`  ⊘ Already optimized or small file`);
  }
}

async function processDirectory(dir) {
  const files = await readdir(dir);

  for (const file of files) {
    const filePath = join(dir, file);
    const stats = await stat(filePath);

    if (stats.isDirectory()) {
      await processDirectory(filePath);
    } else if (stats.isFile() && /\.(png|webp|jpg|jpeg)$/i.test(file)) {
      try {
        await optimizeImage(filePath);
      } catch (error) {
        console.error(`  ✗ Error processing ${filePath}:`, error.message);
      }
    }
  }
}

console.log('Starting image optimization...\n');
await processDirectory(imagesDir);
console.log('\n✓ Image optimization complete!');
