import { GoldstarsApi } from '../../src';
import { IRiotClient } from '../../src/types/Base/IRiotClient';

describe('GoldstarsApi', () => {
  let mockClient: jest.Mocked<IRiotClient>;
  let api: GoldstarsApi;

  beforeEach(() => {
    mockClient = {
      request: jest.fn(),
      requestPD: jest.fn(),
      requestShared: jest.fn(),
      requestGLZ: jest.fn(),
      getAuthProvider: jest.fn(),
      getEntitlementToken: jest.fn(),
    };
    api = new GoldstarsApi(mockClient);
  });

  it('fetches the catalog and returns the response', async () => {
    const response = [{ id: '1b13755f-4d5a-2c9e-6a39-bea7e6c53e7f', tempT: 'Kills' }];
    mockClient.requestPD.mockResolvedValue(response);

    await expect(api.getGoldstars('ap')).resolves.toEqual(response);
    expect(mockClient.requestPD).toHaveBeenCalledWith('ap', 'goldstars/v1/goldstars', {
      method: 'GET',
      signal: undefined,
    });
  });

  it('fetches goldstars for the requested player', async () => {
    const puuid = '492f77ca-aafe-5d26-92c5-b11919d2b532';
    const response = { puuid, version: 32, tempS: {}, tempM: [] };
    mockClient.requestPD.mockResolvedValue(response);

    await expect(api.getPlayerGoldstars('eu', puuid)).resolves.toEqual(response);
    expect(mockClient.requestPD).toHaveBeenCalledWith('eu', `goldstars/v1/players/${puuid}`, {
      method: 'GET',
      signal: undefined,
    });
  });

  it('forwards cancellation signals for both requests', async () => {
    const { signal } = new AbortController();

    await api.getGoldstars('na', { signal });
    await api.getPlayerGoldstars('na', 'other-player', { signal });

    expect(mockClient.requestPD).toHaveBeenNthCalledWith(1, 'na', 'goldstars/v1/goldstars', {
      method: 'GET', signal,
    });
    expect(mockClient.requestPD).toHaveBeenNthCalledWith(2, 'na', 'goldstars/v1/players/other-player', {
      method: 'GET', signal,
    });
  });
});
