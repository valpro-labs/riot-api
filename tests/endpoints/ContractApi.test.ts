import { ActiveRecruitmentEventResponseSchema, ContractApi } from '../../src';

import type { ActiveRecruitmentEventResponse, IRiotClient } from '../../src';

const response = {
  AgentID: 'ddd5a15c-4fbe-42fa-3789-11a55ca5ee04',
  CounterID: 'ddd5a15c-4fbe-42fa-3789-11a55ca5ee04',
  MilestoneThreshold: 200000,
  StartDate: '2026-10-27T21:00:00Z',
  EndDate: '2026-11-25T22:00:00Z',
  IsActive: true,
  includedPlatforms: {
    console: { developmentOnly: false },
    mobile: { developmentOnly: false },
    pc: { developmentOnly: false },
  },
} satisfies ActiveRecruitmentEventResponse;

describe('ContractApi recruitment event', () => {
  let client: jest.Mocked<IRiotClient>;
  let api: ContractApi;

  beforeEach(() => {
    client = {
      request: jest.fn(),
      requestPD: jest.fn(),
      requestShared: jest.fn(),
      requestGLZ: jest.fn(),
      getAuthProvider: jest.fn(),
      getEntitlementToken: jest.fn(),
    };
    api = new ContractApi(client);
  });

  it('fetches the recruitment event from the requested region without a player ID', async () => {
    client.requestPD.mockResolvedValue(response);

    await expect(api.getActiveRecruitmentEvent('ap')).resolves.toEqual(response);
    expect(client.requestPD).toHaveBeenCalledWith(
      'ap',
      'contracts/v1/agents/activeRecruitmentEvent',
      { method: 'GET', signal: undefined }
    );
  });

  it('forwards the cancellation signal', async () => {
    const { signal } = new AbortController();

    await api.getActiveRecruitmentEvent('eu', { signal });

    expect(client.requestPD).toHaveBeenCalledWith(
      'eu',
      'contracts/v1/agents/activeRecruitmentEvent',
      { method: 'GET', signal }
    );
  });

  it('accepts the supplied response with the shared date schema', () => {
    expect(ActiveRecruitmentEventResponseSchema.parse(response)).toEqual({
      ...response,
      StartDate: new Date(response.StartDate),
      EndDate: new Date(response.EndDate),
    });
  });

  it('accepts inactive events and a subset of platforms', () => {
    expect(ActiveRecruitmentEventResponseSchema.safeParse({
      ...response,
      IsActive: false,
      includedPlatforms: { pc: { developmentOnly: true } },
    }).success).toBe(true);
  });

  it('rejects invalid platform flags', () => {
    expect(ActiveRecruitmentEventResponseSchema.safeParse({
      ...response,
      includedPlatforms: { pc: { developmentOnly: 'false' } },
    }).success).toBe(false);
  });
});
