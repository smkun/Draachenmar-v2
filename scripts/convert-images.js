import fs from "fs";
import path from "path";
import sharp from "sharp";

const SRC = "assets_src";
const OUT = "public/images";
const widths = [320, 640, 960, 1280, 1600];

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(png|jpe?g)$/i.test(e.name)) yield p;
  }
}

async function convertImages() {
  console.log('🖼️  Starting image conversion...');

  // Ensure output directory exists
  if (!fs.existsSync(OUT)) {
    fs.mkdirSync(OUT, { recursive: true });
  }

  let processedCount = 0;
  let skippedCount = 0;

  for (const file of walk(SRC)) {
    const rel = path.relative(SRC, file).replace(/\.(png|jpe?g)$/i, "");
    console.log(`📁 Processing: ${file}`);

    for (const w of widths) {
      const out = path.join(OUT, `${rel}-${w}.webp`);

      // Create output directory if it doesn't exist
      await fs.promises.mkdir(path.dirname(out), { recursive: true });

      // Check if output file already exists and is newer than source
      const sourceStats = await fs.promises.stat(file);
      let shouldProcess = true;

      try {
        const outStats = await fs.promises.stat(out);
        if (outStats.mtime > sourceStats.mtime) {
          shouldProcess = false;
          skippedCount++;
        }
      } catch (err) {
        // Output file doesn't exist, so we need to process
        shouldProcess = true;
      }

      if (shouldProcess) {
        try {
          await sharp(file)
            .resize({ width: w })
            .webp({ quality: 75 })
            .toFile(out);

          console.log(`  ✅ Generated: ${out}`);
          processedCount++;
        } catch (error) {
          console.error(`  ❌ Error processing ${file} at ${w}px:`, error.message);
        }
      } else {
        console.log(`  ⏭️  Skipped (up to date): ${out}`);
      }
    }
  }

  console.log(`\n🎉 Image conversion complete!`);
  console.log(`📊 Processed: ${processedCount} images`);
  console.log(`⏭️  Skipped: ${skippedCount} images (up to date)`);
}

// Handle both direct execution and import
if (process.argv[1] === import.meta.url.replace('file://', '')) {
  convertImages().catch(console.error);
}

export { convertImages };