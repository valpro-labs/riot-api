
import { RiotClient } from './RiotClient';
import { AuthApi } from '../endpoints/AuthApi';
import { BloomlineApi } from '../endpoints/BloomlineApi';
import { ContractApi } from '../endpoints/ContractApi';
import { CoreGameApi } from '../endpoints/CoreGameApi';
import { EsportsApi } from '../endpoints/EsportsApi';
import { FavoritesApi } from '../endpoints/FavoritesApi';
import { GoldstarsApi } from '../endpoints/GoldstarsApi';
import { NewsFeedApi } from '../endpoints/NewsFeedApi';
import { PartyApi } from '../endpoints/PartyApi';
import { PreGameApi } from '../endpoints/PreGameApi';
import { PvpApi } from '../endpoints/PvpApi';
import { RestrictionsApi } from '../endpoints/RestrictionsApi';
import { StoreApi } from '../endpoints/StoreApi';
import { RiotClientConfig } from '../types/Base/RiotClientConfig';

class RiotApi {
  public client: RiotClient;

  public authApi: AuthApi;
  public pvpApi: PvpApi;
  public storeApi: StoreApi;
  public contractApi: ContractApi;
  public preGameApi: PreGameApi;
  public newsFeedApi: NewsFeedApi;
  public partyApi: PartyApi;
  public coreGameApi: CoreGameApi;
  public favoritesApi: FavoritesApi;
  public esportsApi: EsportsApi;
  public restrictionsApi: RestrictionsApi;
  public bloomlineApi: BloomlineApi;
  public goldstarsApi: GoldstarsApi;

  constructor(config: RiotClientConfig) {
    this.client = new RiotClient({
      authProvider: config.authProvider,
      versionProvider: config.versionProvider,
    });

    this.authApi = new AuthApi(this.client);
    this.pvpApi = new PvpApi(this.client);
    this.storeApi = new StoreApi(this.client);
    this.contractApi = new ContractApi(this.client);
    this.preGameApi = new PreGameApi(this.client);
    this.newsFeedApi = new NewsFeedApi(this.client);
    this.partyApi = new PartyApi(this.client);
    this.coreGameApi = new CoreGameApi(this.client);
    this.favoritesApi = new FavoritesApi(this.client);
    this.esportsApi = new EsportsApi(this.client);
    this.restrictionsApi = new RestrictionsApi(this.client);
    this.bloomlineApi = new BloomlineApi(this.client);
    this.goldstarsApi = new GoldstarsApi(this.client);
  }
}

export { RiotApi };
