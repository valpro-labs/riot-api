import { z } from 'zod';
import { weakUUIDSchema, characterIDSchema, millisSchema, dateSchema } from '../Shared/Common';


export const HighestRewardedLevelEntrySchema = z.object({
  Amount: z.number(),
  Version: z.number(),
});
export type HighestRewardedLevelEntry = z.input<typeof HighestRewardedLevelEntrySchema>;

export const ContractProgressionSchema = z.object({
  Version: z.number(),
  TotalProgressionEarned: z.number(),
});
export type ContractProgression = z.input<typeof ContractProgressionSchema>;

export const ContractSchema = z.object({
  ContractDefinitionID: weakUUIDSchema,
  ContractProgression: ContractProgressionSchema,
  ProgressionLevelReached: z.number(),
  ProgressionTowardsNextLevel: z.number(),
});
export type Contract = z.input<typeof ContractSchema>;

export const XPGrantModifierEntrySchema = z.object({
  Value: z.number(),
  Name: z.enum(['RESTRICTIONS_XP', 'PREMIUM_CONTRACT_XP']),
  BaseOnly: z.boolean(),
});
export type XPGrantModifierEntry = z.input<typeof XPGrantModifierEntrySchema>;

export const XPGrantModifierSchema = z.object({
  Value: z.number(),
  BaseMultiplierValue: z.number(),
  Modifiers: z.array(XPGrantModifierEntrySchema),
});
export type XPGrantModifier = z.input<typeof XPGrantModifierSchema>;

export const XPGrantsSchema = z.object({
  GamePlayed: z.number(),
  GameWon: z.number(),
  RoundPlayed: z.number(),
  RoundWon: z.number(),
  Missions: z.object({}),
  Modifier: XPGrantModifierSchema,
  NumAFKRounds: z.number(),
});
export type XPGrants = z.input<typeof XPGrantsSchema>;

export const MissionDeltaObjectiveSchema = z.object({
  ID: weakUUIDSchema,
  ProgressBefore: z.number(),
  ProgressAfter: z.number(),
});
export type MissionDeltaObjective = z.input<typeof MissionDeltaObjectiveSchema>;

export const MissionDeltaSchema = z.object({
  ID: weakUUIDSchema,
  Objectives: z.record(weakUUIDSchema, z.number()),
  ObjectiveDeltas: z.record(weakUUIDSchema, MissionDeltaObjectiveSchema),
});
export type MissionDelta = z.input<typeof MissionDeltaSchema>;

export const ContractDeltaSchema = z.object({
  ID: weakUUIDSchema,
  TotalXPBefore: z.number(),
  TotalXPAfter: z.number(),
});
export type ContractDelta = z.input<typeof ContractDeltaSchema>;

export const ProcessedMatchSchema = z.object({
  ID: weakUUIDSchema.describe('Match ID'),
  StartTime: millisSchema,
  XPGrants: XPGrantsSchema.nullable(),
  RewardGrants: z.object({}).nullable(),
  MissionDeltas: z.record(weakUUIDSchema, MissionDeltaSchema).nullable(),
  ContractDeltas: z.record(weakUUIDSchema, ContractDeltaSchema).nullable(),
  CouldProgressMissions: z.boolean(),
});
export type ProcessedMatch = z.input<typeof ProcessedMatchSchema>;

export const MissionSchema = z.object({
  ID: weakUUIDSchema,
  Objectives: z.record(weakUUIDSchema, z.number()),
  Complete: z.boolean(),
  ExpirationTime: dateSchema,
});
export type Mission = z.input<typeof MissionSchema>;

export const ActiveRecruitmentEventProgressSchema = z.object({
  AgentID: characterIDSchema,
  Version: z.number(),
  CounterID: weakUUIDSchema,
  ProgressionEarned: z.number(),
});
export type ActiveRecruitmentEventProgress = z.input<typeof ActiveRecruitmentEventProgressSchema>;

export const MissionMetadataSchema = z.object({
  WeeklyCheckpoint: dateSchema,
  WeeklyRefillTime: dateSchema,
});
export type MissionMetadata = z.input<typeof MissionMetadataSchema>;

export const ContractsSchema = z.object({
  Version: z.number(),
  Subject: weakUUIDSchema.describe('Player UUID'),
  Contracts: z.array(ContractSchema),
  ActiveRecruitmentEventProgress: ActiveRecruitmentEventProgressSchema,
  Missions: z.array(MissionSchema),
  MissionMetadata: MissionMetadataSchema,
  BTEMilestone: z.number(),
});

export type ContractsResponse = z.input<typeof ContractsSchema>;

