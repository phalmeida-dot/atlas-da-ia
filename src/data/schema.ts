import { z } from "zod";

export const SYNTHETIC_AI_PATTERN = /\b(v\d{2,}|v[5-9](?:\.\d+)?|x\d{2,}|video-0[4-9])\b/i;

export const DiscoveredAiSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  company: z.string().optional().nullable(),
  category: z.string().optional().nullable(),
  specialty: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  official_url: z.string().optional().nullable(),
  source: z.string().optional().nullable(),
  created_at: z.string().optional().nullable(),
}).passthrough();

export const DiscoveredEventSchema = z.object({
  id: z.string().min(1),
  year: z.union([z.number(), z.string()]),
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  source: z.string().optional().nullable(),
  created_at: z.string().optional().nullable(),
}).passthrough();

export const NewsItemSchema = z.object({
  title: z.string().min(1),
  link: z.string().min(1),
  source: z.string().optional(),
  pubDate: z.string().optional(),
  publishedAt: z.string().optional(),
}).passthrough();

export const NewsPayloadSchema = z.object({
  updatedAt: z.string().min(1),
  items: z.array(NewsItemSchema),
});

export const DataManifestSchema = z.object({
  version: z.number(),
  updatedAt: z.string().min(1),
  generatedAt: z.string().optional(),
  source: z.string().optional(),
  counts: z.object({
    discoveredAis: z.number(),
    quarantinedAis: z.number(),
    discoveredEvents: z.number(),
    addedEventsFromDelta: z.number(),
    discoveredBenchmarks: z.number(),
    discoveredFundamentals: z.number(),
    newsItems: z.number(),
  }),
  files: z.record(
    z.string(),
    z.object({
      sha256: z.string().length(64),
      bytes: z.number().nonnegative(),
      count: z.number().nonnegative(),
    })
  ),
});

export type DataManifest = z.infer<typeof DataManifestSchema>;

export const AiSpecificVideoSchema = z.object({
  videoId: z.string().regex(/^[\w-]{11}$/),
  title: z.string().min(1),
  channel: z.string(),
  durationSec: z.number().int().positive().max(150 * 60),
  duration: z.string().min(1),
  views: z.number().nonnegative(),
  publishedText: z.string().optional(),
  publishedApprox: z.string().nullable().optional(),
  link: z.string().min(1),
}).passthrough();

export const VideosByAiSchema = z.object({
  updatedAt: z.string().min(1),
  byAi: z.record(
    z.string(),
    z.object({
      name: z.string().min(1),
      kind: z.enum(["curated", "discovered"]),
      videos: z.array(AiSpecificVideoSchema).max(3),
    })
  ),
});
