#!/usr/bin/env node

/**
 * Build Search Index Script
 *
 * Parses all markdown content from Astro content collections and generates
 * a search-index.json file optimized for Fuse.js client-side search.
 *
 * Features:
 * - Extracts front matter and content from all collections
 * - Removes markdown formatting for cleaner search text
 * - Implements content trimming to optimize index size
 * - Generates URL-friendly slugs for each entry
 * - Creates searchable fields with appropriate weights
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');

// Content collections configuration
const COLLECTIONS = [
  'chapters',
  'places',
  'people',
  'factions',
  'deities',
  'timeline',
  'calendar',
  'items'
];

// Content processing configuration
const CONFIG = {
  maxContentLength: 500,     // Maximum characters of content to include
  maxSummaryLength: 200,     // Maximum summary length
  stopWords: ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by'],
  searchableFields: ['title', 'summary', 'content', 'tags', 'chapter', 'type']
};

/**
 * Removes markdown formatting and cleans text for search
 */
function cleanMarkdownText(text) {
  if (!text) return '';

  return text
    // Remove markdown headers
    .replace(/^#{1,6}\s+/gm, '')
    // Remove markdown links but keep text
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
    // Remove markdown emphasis
    .replace(/[*_]{1,2}([^*_]+)[*_]{1,2}/g, '$1')
    // Remove code blocks
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    // Remove markdown lists
    .replace(/^[-*+]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    // Remove extra whitespace
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Generates URL-friendly slug from title
 */
function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/**
 * Trims content to specified length while preserving word boundaries
 */
function trimContent(content, maxLength) {
  if (!content || content.length <= maxLength) return content;

  const trimmed = content.substring(0, maxLength);
  const lastSpace = trimmed.lastIndexOf(' ');

  return lastSpace > maxLength * 0.8
    ? trimmed.substring(0, lastSpace) + '...'
    : trimmed + '...';
}

/**
 * Extracts searchable content from markdown file
 */
function processMarkdownFile(filePath, collection) {
  try {
    const fileContent = readFileSync(filePath, 'utf-8');
    const { data: frontMatter, content } = matter(fileContent);

    // Skip draft content
    if (frontMatter.draft) {
      return null;
    }

    // Extract filename for slug generation
    const filename = filePath.split('/').pop().replace('.md', '');
    const slug = frontMatter.slug || generateSlug(frontMatter.title || filename);

    // Clean and process content
    const cleanContent = cleanMarkdownText(content);
    const trimmedContent = trimContent(cleanContent, CONFIG.maxContentLength);
    const trimmedSummary = trimContent(frontMatter.summary || '', CONFIG.maxSummaryLength);

    // Create search entry
    const searchEntry = {
      id: `${collection}/${slug}`,
      type: collection,
      slug: slug,
      url: `/${collection}/${slug}`,
      title: frontMatter.title || filename,
      summary: trimmedSummary,
      content: trimmedContent,
      tags: frontMatter.tags || [],
      chapter: frontMatter.chapter || '',

      // Collection-specific fields
      ...(collection === 'places' && {
        region: frontMatter.region,
        population: frontMatter.population,
        government: frontMatter.government
      }),

      ...(collection === 'people' && {
        race: frontMatter.race,
        class: frontMatter.class,
        occupation: frontMatter.occupation,
        location: frontMatter.location,
        faction: frontMatter.faction
      }),

      ...(collection === 'factions' && {
        factionType: frontMatter.factionType,
        headquarters: frontMatter.headquarters,
        leader: frontMatter.leader
      }),

      ...(collection === 'deities' && {
        domain: frontMatter.domain,
        alignment: frontMatter.alignment,
        symbol: frontMatter.symbol
      }),

      ...(collection === 'timeline' && {
        era: frontMatter.era,
        year: frontMatter.year,
        age: frontMatter.age
      }),

      ...(collection === 'items' && {
        itemType: frontMatter.itemType,
        rarity: frontMatter.rarity,
        value: frontMatter.value
      }),

      // Search optimization fields
      _searchText: [
        frontMatter.title,
        trimmedSummary,
        trimmedContent,
        ...(frontMatter.tags || []),
        frontMatter.chapter
      ].filter(Boolean).join(' ').toLowerCase(),

      // Metadata
      source: frontMatter.source || 'Draachenmar 3.4 PDF',
      publishDate: frontMatter.publishDate || null,
      image: frontMatter.image || null
    };

    return searchEntry;
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Recursively scans directory for markdown files
 */
function scanDirectory(dirPath) {
  const files = [];

  try {
    const items = readdirSync(dirPath);

    for (const item of items) {
      const fullPath = join(dirPath, item);
      const stat = statSync(fullPath);

      if (stat.isDirectory()) {
        files.push(...scanDirectory(fullPath));
      } else if (item.endsWith('.md')) {
        files.push(fullPath);
      }
    }
  } catch (error) {
    console.warn(`⚠️  Warning: Could not scan directory ${dirPath}:`, error.message);
  }

  return files;
}

/**
 * Main build process
 */
async function buildSearchIndex() {
  console.log('🔍 Starting search index generation...');

  const searchIndex = [];
  const contentDir = join(projectRoot, 'src', 'content');

  let totalFiles = 0;
  let processedFiles = 0;
  let skippedFiles = 0;

  // Process each collection
  for (const collection of COLLECTIONS) {
    const collectionPath = join(contentDir, collection);

    console.log(`📁 Processing collection: ${collection}`);

    try {
      const markdownFiles = scanDirectory(collectionPath);
      totalFiles += markdownFiles.length;

      for (const filePath of markdownFiles) {
        const entry = processMarkdownFile(filePath, collection);

        if (entry) {
          searchIndex.push(entry);
          processedFiles++;
          console.log(`  ✅ Processed: ${entry.title}`);
        } else {
          skippedFiles++;
          console.log(`  ⏭️  Skipped: ${filePath.split('/').pop()}`);
        }
      }
    } catch (error) {
      console.warn(`⚠️  Warning: Collection ${collection} not found or inaccessible`);
    }
  }

  // Sort index by type, then title
  searchIndex.sort((a, b) => {
    if (a.type !== b.type) {
      return a.type.localeCompare(b.type);
    }
    return a.title.localeCompare(b.title);
  });

  // Generate index metadata
  const indexMetadata = {
    generated: new Date().toISOString(),
    version: '1.0.0',
    totalEntries: searchIndex.length,
    collections: COLLECTIONS.reduce((acc, collection) => {
      acc[collection] = searchIndex.filter(entry => entry.type === collection).length;
      return acc;
    }, {}),
    config: CONFIG
  };

  // Create final search data structure
  const searchData = {
    metadata: indexMetadata,
    entries: searchIndex
  };

  // Write search index to public directory
  const outputPath = join(projectRoot, 'public', 'search-index.json');
  writeFileSync(outputPath, JSON.stringify(searchData, null, 2));

  // Generate statistics
  const indexSize = (JSON.stringify(searchData).length / 1024).toFixed(2);

  console.log('\n🎉 Search index generation complete!');
  console.log('📊 Statistics:');
  console.log(`   📄 Total files scanned: ${totalFiles}`);
  console.log(`   ✅ Files processed: ${processedFiles}`);
  console.log(`   ⏭️  Files skipped: ${skippedFiles}`);
  console.log(`   📚 Total search entries: ${searchIndex.length}`);
  console.log(`   💾 Index size: ${indexSize} KB`);
  console.log(`   📍 Output: ${outputPath}`);

  // Show collection breakdown
  console.log('\n📁 Collection breakdown:');
  for (const [collection, count] of Object.entries(indexMetadata.collections)) {
    console.log(`   ${collection}: ${count} entries`);
  }

  return searchData;
}

// Install gray-matter if not present, then run
async function ensureDependencies() {
  try {
    await import('gray-matter');
  } catch (error) {
    console.log('📦 Installing gray-matter dependency...');
    const { execSync } = await import('child_process');
    execSync('npm install gray-matter', { stdio: 'inherit' });
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  ensureDependencies()
    .then(() => buildSearchIndex())
    .catch(error => {
      console.error('❌ Search index generation failed:', error);
      process.exit(1);
    });
}

export { buildSearchIndex };