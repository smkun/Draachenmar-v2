# Assets Source Directory

This directory contains original images that will be processed into responsive WebP images.

## Directory Structure

- `chapters/` - Images for chapter content
- `places/` - Images for locations and geographical features
- `people/` - Character portraits and artwork
- `factions/` - Organization symbols and artwork
- `deities/` - Divine artwork and symbols
- `timeline/` - Historical imagery
- `calendar/` - Seasonal and calendar-related images
- `items/` - Magic items, weapons, and equipment

## Supported Formats

- PNG files (recommended)
- JPG/JPEG files

## Processing

Images placed in this directory will be automatically converted to WebP format at multiple breakpoints (320, 640, 960, 1280, 1600 pixels wide) and placed in `public/images/` with the same directory structure.

Example:
- Input: `assets_src/places/gulanbarak/fortress.png`
- Output:
  - `public/images/places/gulanbarak/fortress-320.webp`
  - `public/images/places/gulanbarak/fortress-640.webp`
  - `public/images/places/gulanbarak/fortress-960.webp`
  - `public/images/places/gulanbarak/fortress-1280.webp`
  - `public/images/places/gulanbarak/fortress-1600.webp`

## Usage

Run the image conversion script:
```bash
pnpm run convert-images
```