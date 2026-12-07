import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AmazonGamelift } from "./resources/amazon-gamelift.js";
import { Applications } from "./resources/applications.js";
import { ContainerFleetApi } from "./resources/container-fleet-api.js";
import { ContainerGroupDefinitionApi } from "./resources/container-group-definition-api.js";
import { Operations } from "./resources/operations.js";
import { Streamgroups } from "./resources/streamgroups.js";
import { Streamsessions } from "./resources/streamsessions.js";
import { Streamurls } from "./resources/streamurls.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon GameLift. 107 operation(s).
 */
export class AmazonGameliftClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #amazonGamelift?: AmazonGamelift;
  #applications?: Applications;
  #containerFleetApi?: ContainerFleetApi;
  #containerGroupDefinitionApi?: ContainerGroupDefinitionApi;
  #operations?: Operations;
  #streamgroups?: Streamgroups;
  #streamsessions?: Streamsessions;
  #streamurls?: Streamurls;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_GAMELIFT_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonGameliftClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get amazonGamelift(): AmazonGamelift {
    return (this.#amazonGamelift ??= new AmazonGamelift(this.#rawClient, this.#servers, this.#auth));
  }

  get applications(): Applications {
    return (this.#applications ??= new Applications(this.#rawClient, this.#servers, this.#auth));
  }

  get containerFleetApi(): ContainerFleetApi {
    return (this.#containerFleetApi ??= new ContainerFleetApi(this.#rawClient, this.#servers, this.#auth));
  }

  get containerGroupDefinitionApi(): ContainerGroupDefinitionApi {
    return (this.#containerGroupDefinitionApi ??= new ContainerGroupDefinitionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get streamgroups(): Streamgroups {
    return (this.#streamgroups ??= new Streamgroups(this.#rawClient, this.#servers, this.#auth));
  }

  get streamsessions(): Streamsessions {
    return (this.#streamsessions ??= new Streamsessions(this.#rawClient, this.#servers, this.#auth));
  }

  get streamurls(): Streamurls {
    return (this.#streamurls ??= new Streamurls(this.#rawClient, this.#servers, this.#auth));
  }
}
