import { IRiotClient } from '../types/Base/IRiotClient';
import { RequestOptions } from '../types/Base/RequestOptions';

import type { GoldstarsResponse, PlayerGoldstarsResponse } from '../types/Goldstars';
import type { Region } from '../types/Shared/ValorantType';

export class GoldstarsApi {
  private client: IRiotClient;

  constructor(client: IRiotClient) {
    this.client = client;
  }

  /**
   * [API Docs](https://valdocs.prometheuz.me/endpoint/goldstars)
   */
  public async getGoldstars(region: Region, options?: RequestOptions) {
    return this.client.requestPD<GoldstarsResponse>(region, 'goldstars/v1/goldstars', {
      method: 'GET',
      signal: options?.signal,
    });
  }

  /**
   * [API Docs](https://valdocs.prometheuz.me/endpoint/player-goldstars)
   */
  public async getPlayerGoldstars(region: Region, puuid: string, options?: RequestOptions) {
    return this.client.requestPD<PlayerGoldstarsResponse>(region, `goldstars/v1/players/${puuid}`, {
      method: 'GET',
      signal: options?.signal,
    });
  }
}
