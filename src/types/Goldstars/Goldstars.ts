import { z } from 'zod';

import { playerUUIDSchema, seasonIDSchema, weakUUIDSchema } from '../Shared/Common';

export const GoldstarSchema = z.object({
  id: weakUUIDSchema,
  tempT: z.string().describe('Internal goldstar name'),
});
export type Goldstar = z.input<typeof GoldstarSchema>;

export const GoldstarsResponseSchema = z.array(GoldstarSchema);
export type GoldstarsResponse = z.input<typeof GoldstarsResponseSchema>;

export const GoldstarActSummarySchema = z.object({
  id: weakUUIDSchema,
  tempC: z.number().describe('Times earned in the act'),
  tempB: z.number().describe('Best value in the act'),
});
export type GoldstarActSummary = z.input<typeof GoldstarActSummarySchema>;

export const PlayerGoldstarsActSchema = z.object({
  tempS: seasonIDSchema,
  tempA: z.record(weakUUIDSchema, GoldstarActSummarySchema),
});
export type PlayerGoldstarsAct = z.input<typeof PlayerGoldstarsActSchema>;

export const GoldstarMatchValueSchema = z.object({
  id: weakUUIDSchema,
  tempV: z.number().describe('Raw value; units depend on the response version'),
  tempB: z.boolean().describe('Whether this is an act record'),
});
export type GoldstarMatchValue = z.input<typeof GoldstarMatchValueSchema>;

export const PlayerGoldstarsMatchSchema = z.object({
  id: z.string().describe('Empty; the match ID is unavailable'),
  tempG: z.number().describe('Match start time in milliseconds since epoch'),
  tempP: z.record(playerUUIDSchema, z.object({
    tempA: z.record(weakUUIDSchema, GoldstarMatchValueSchema),
  })),
});
export type PlayerGoldstarsMatch = z.input<typeof PlayerGoldstarsMatchSchema>;

export const PlayerGoldstarsResponseSchema = z.object({
  puuid: playerUUIDSchema,
  version: z.number(),
  tempS: z.record(seasonIDSchema, PlayerGoldstarsActSchema)
    .describe('Act summaries; the all-zero UUID represents all time'),
  tempM: z.array(PlayerGoldstarsMatchSchema),
});
export type PlayerGoldstarsResponse = z.input<typeof PlayerGoldstarsResponseSchema>;
