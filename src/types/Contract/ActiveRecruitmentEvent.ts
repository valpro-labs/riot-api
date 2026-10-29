import { z } from 'zod';

import { characterIDSchema, dateSchema, weakUUIDSchema } from '../Shared/Common';

export const ActiveRecruitmentEventResponseSchema = z.object({
  AgentID: characterIDSchema,
  CounterID: weakUUIDSchema,
  MilestoneThreshold: z.number(),
  StartDate: dateSchema,
  EndDate: dateSchema,
  IsActive: z.boolean(),
  includedPlatforms: z.record(z.string(), z.object({
    developmentOnly: z.boolean(),
  })),
});

export type ActiveRecruitmentEventResponse = z.input<typeof ActiveRecruitmentEventResponseSchema>;
