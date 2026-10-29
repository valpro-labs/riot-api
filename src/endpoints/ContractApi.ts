import { IRiotClient } from '../types/Base/IRiotClient';
import { RequestOptions } from '../types/Base/RequestOptions';

import type { ActiveRecruitmentEventResponse } from '../types/Contract/ActiveRecruitmentEvent';
import type { ContractsResponse } from '../types/Contract/Contracts';
import type { Region } from '../types/Shared/ValorantType';

export class ContractApi {
  private client: IRiotClient;

  constructor(client: IRiotClient) {
    this.client = client;
  }

  public async getActiveRecruitmentEvent(region: Region, options?: RequestOptions) {
    return this.client.requestPD<ActiveRecruitmentEventResponse>(
      region,
      'contracts/v1/agents/activeRecruitmentEvent',
      {
        method: 'GET',
        signal: options?.signal,
      }
    );
  }

  /**
   * [API Docs](https://valdocs.prometheuz.me/endpoint/contracts)
   */
  public async getContracts(region: Region, uuid: string, options?: RequestOptions) {
    return this.client.requestPD<ContractsResponse>(
      region,
      `contracts/v1/contracts/${uuid}`,
      {
        method: 'GET',
        signal: options?.signal,
      }
    );
  }
}
