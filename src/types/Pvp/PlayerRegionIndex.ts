import { z } from 'zod';
import { characterIDSchema, matchIDSchema, playerUUIDSchema, seasonIDSchema, weakUUIDSchema } from '../Shared/Common';

export const PlayerRegionIndexValuesSchema = z.object({
  winRate: z.number(),
  attackWinRate: z.number(),
  defenseWinRate: z.number(),
  tempValueF: z.number(),
  regionIndex: z.number(),
  totalGames: z.number(),
  computedFromValidSeasons: z.boolean(),
});
export type PlayerRegionIndexValues = z.input<typeof PlayerRegionIndexValuesSchema>;

export const PlayerRegionIndexMatchSchema = z.object({
  matchId: matchIDSchema,
  agentId: characterIDSchema,
  actIndexBefore: z.number(),
  actIndexAfter: z.number(),
  tempValueF: z.number(),
  attackWinRate: z.number(),
  defenseWinRate: z.number(),
  outcome: z.enum(['Win', 'Lose', 'Draw']),
});
export type PlayerRegionIndexMatch = z.input<typeof PlayerRegionIndexMatchSchema>;

export const PlayerRegionIndexAgentSchema = z.object({
  agentId: characterIDSchema,
});
export type PlayerRegionIndexAgent = z.input<typeof PlayerRegionIndexAgentSchema>;

export const PlayerRegionIndexMapSchema = z.object({
  regionId: weakUUIDSchema,
  values: PlayerRegionIndexValuesSchema,
  deltaValues: PlayerRegionIndexValuesSchema,
  bestMatch: PlayerRegionIndexMatchSchema,
  matchHistory: z.array(PlayerRegionIndexMatchSchema),
  topAgents: z.array(PlayerRegionIndexAgentSchema),
  version: z.number(),
});
export type PlayerRegionIndexMap = z.input<typeof PlayerRegionIndexMapSchema>;

export const PlayerRegionIndexSchema = z.object({
  subject: playerUUIDSchema,
  platformGroup: z.string(),
  seasonId: seasonIDSchema,
  regionData: z.record(weakUUIDSchema, PlayerRegionIndexMapSchema),
});
export type PlayerRegionIndexResponse = z.input<typeof PlayerRegionIndexSchema>;
