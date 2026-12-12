
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const inputDir = path.join(process.cwd(), "src", "components");

const supportedExtensions = [
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".tif",
  ".tiff",
  ".bmp",
  ".avif",
  ".svg",
  ".heic",
  ".heif",
];

async function getImages(directory) {
  const entries = await fs.promises.readdir(directory, {
    withFileTypes: true,
  });

  let files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files = files.concat(await getImages(fullPath));
    } else if (
      supportedExtensions.includes(path.extname(entry.name).toLowerCase())
    ) {
      files.push(fullPath);
    }
  }

  return files;
}

async function convertToWebp() {
  if (!fs.existsSync(inputDir)) {
    console.error("Images directory not found!");
    return;
  }

  const images = await getImages(inputDir);

  let converted = 0;
  let skipped = 0;
  let failed = 0;

  console.log(`Found ${images.length} images.\n`);

  for (const imagePath of images) {
    const extension = path.extname(imagePath);
    const outputPath = imagePath.slice(0, -extension.length) + ".webp";

    // جلوگیری از بازنویسی فایل‌های موجود
    if (fs.existsSync(outputPath)) {
      console.log(`SKIPPED: ${imagePath}`);
      skipped++;
      continue;
    }

    try {
      await sharp(imagePath, {
        animated: extension.toLowerCase() === ".gif",
      })
        .webp({
          quality: 85,
          effort: 6,
        })
        .toFile(outputPath);

      console.log(`CONVERTED: ${outputPath}`);
      converted++;
    } catch (error) {
      console.error(`FAILED: ${imagePath}`, error.message);
      failed++;
    }
  }

  console.log("\n========== RESULT ==========");
  console.log(`Total images: ${images.length}`);
  console.log(`Converted: ${converted}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed: ${failed}`);
  console.log("============================");
}

convertToWebp();
