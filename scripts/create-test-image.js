import sharp from 'sharp';
import fs from 'fs';

// Create a simple test image
const testImage = sharp({
  create: {
    width: 1920,
    height: 1080,
    channels: 4,
    background: { r: 70, g: 130, b: 180, alpha: 1 }
  }
});

// Add some text overlay (if possible) or just save the solid color
testImage
  .png()
  .toFile('assets_src/places/test-location.png')
  .then(() => {
    console.log('✅ Test image created: assets_src/places/test-location.png');
  })
  .catch(console.error);