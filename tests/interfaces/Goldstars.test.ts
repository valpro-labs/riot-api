import { GoldstarsResponseSchema, PlayerGoldstarsResponseSchema } from '../../src';

const puuid = '492f77ca-aafe-5d26-92c5-b11919d2b532';
const otherPuuid = '039acf5e-7805-56f4-afa7-3d63486d228a';
const goldstarId = '1b13755f-4d5a-2c9e-6a39-bea7e6c53e7f';
const allTimeId = '00000000-0000-0000-0000-000000000000';

describe('Goldstars schemas', () => {
  it('accepts empty catalogs and preserves internal names for unknown goldstars', () => {
    expect(GoldstarsResponseSchema.parse([])).toEqual([]);
    const response = [{ id: allTimeId, tempT: 'FutureGoldstar' }];
    expect(GoldstarsResponseSchema.parse(response)).toEqual(response);
  });

  it.each([31, 32])('accepts version %s without rounding or changing raw units', (version) => {
    const response = {
      puuid,
      version,
      tempS: {
        [allTimeId]: {
          tempS: allTimeId,
          tempA: { [goldstarId]: { id: goldstarId, tempC: 3, tempB: 24.000001 } },
        },
      },
      tempM: [{
        id: '',
        tempG: 1792281600000,
        tempP: {
          [puuid]: { tempA: { [goldstarId]: { id: goldstarId, tempV: 24.000001, tempB: true } } },
          [otherPuuid]: { tempA: {} },
        },
      }],
    };

    expect(PlayerGoldstarsResponseSchema.parse(response)).toEqual(response);
  });

  it('accepts players and matches without goldstars', () => {
    const response = { puuid, version: 32, tempS: {}, tempM: [] };
    expect(PlayerGoldstarsResponseSchema.parse(response)).toEqual(response);

    const matchResponse = { ...response, tempM: [{ id: '', tempG: 1792281600000, tempP: {} }] };
    expect(PlayerGoldstarsResponseSchema.parse(matchResponse)).toEqual(matchResponse);
  });

  it('rejects numeric record flags in match awards', () => {
    const response = {
      puuid,
      version: 32,
      tempS: {},
      tempM: [{
        id: '',
        tempG: 1792281600000,
        tempP: {
          [puuid]: { tempA: { [goldstarId]: { id: goldstarId, tempV: 24, tempB: 1 } } },
        },
      }],
    };

    expect(PlayerGoldstarsResponseSchema.safeParse(response).success).toBe(false);
  });
});
