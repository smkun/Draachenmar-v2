import { defineCollection, z } from 'astro:content';

// Base schema for all content types
const baseSchema = z.object({
  title: z.string(),
  summary: z.string(),
  tags: z.array(z.string()),
  image: z.string().optional(),
  source: z.string().default('Draachenmar 3.4 PDF'),
  draft: z.boolean().default(false),
  publishDate: z.date().optional(),
});

// Chapter content schema
const chapterSchema = baseSchema.extend({
  type: z.literal('chapter'),
  chapter: z.string(),
  order: z.number().optional(),
});

// Place content schema
const placeSchema = baseSchema.extend({
  type: z.literal('place'),
  chapter: z.string(),
  region: z.string().optional(),
  population: z.string().optional(),
  government: z.string().optional(),
  economy: z.string().optional(),
  defenses: z.string().optional(),
});

// People content schema
const peopleSchema = baseSchema.extend({
  type: z.literal('person'),
  chapter: z.string(),
  race: z.string().optional(),
  class: z.string().optional(),
  alignment: z.string().optional(),
  occupation: z.string().optional(),
  location: z.string().optional(),
  faction: z.string().optional(),
});

// Faction content schema
const factionSchema = baseSchema.extend({
  type: z.literal('faction'),
  chapter: z.string(),
  factionType: z.string().optional(),
  headquarters: z.string().optional(),
  leader: z.string().optional(),
  goals: z.string().optional(),
  resources: z.string().optional(),
  allies: z.array(z.string()).optional(),
  enemies: z.array(z.string()).optional(),
});

// Deity content schema
const deitySchema = baseSchema.extend({
  type: z.literal('deity'),
  chapter: z.string(),
  domain: z.array(z.string()).optional(),
  alignment: z.string().optional(),
  symbol: z.string().optional(),
  worshipers: z.string().optional(),
  temples: z.array(z.string()).optional(),
});

// Timeline content schema
const timelineSchema = baseSchema.extend({
  type: z.literal('timeline'),
  era: z.string().optional(),
  year: z.number().optional(),
  age: z.string().optional(),
});

// Calendar content schema
const calendarSchema = baseSchema.extend({
  type: z.literal('calendar'),
  calendarType: z.string().optional(),
  season: z.string().optional(),
  month: z.string().optional(),
  festivals: z.array(z.string()).optional(),
});

// Item content schema
const itemSchema = baseSchema.extend({
  type: z.literal('item'),
  chapter: z.string(),
  itemType: z.string().optional(),
  rarity: z.string().optional(),
  value: z.string().optional(),
  location: z.string().optional(),
});

// Define collections
export const collections = {
  chapters: defineCollection({
    type: 'content',
    schema: chapterSchema,
  }),
  places: defineCollection({
    type: 'content',
    schema: placeSchema,
  }),
  people: defineCollection({
    type: 'content',
    schema: peopleSchema,
  }),
  factions: defineCollection({
    type: 'content',
    schema: factionSchema,
  }),
  deities: defineCollection({
    type: 'content',
    schema: deitySchema,
  }),
  timeline: defineCollection({
    type: 'content',
    schema: timelineSchema,
  }),
  calendar: defineCollection({
    type: 'content',
    schema: calendarSchema,
  }),
  items: defineCollection({
    type: 'content',
    schema: itemSchema,
  }),
};