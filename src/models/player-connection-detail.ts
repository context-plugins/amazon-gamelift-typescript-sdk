import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  playerConnectionEndpointSchema,
  type PlayerConnectionEndpoint,
} from "./player-connection-endpoint.js";

export type PlayerConnectionDetail = {
  /** A unique identifier for a player associated with this connection. */
  playerId?: string;
  /**
   * List of connection endpoints for the game client. Your game client uses these IP address(es)
   * and port(s) to connect to the game session. When player gateway is enabled, these are relay
   * endpoints with benefits such as DDoS protection. When disabled, this is the game server
   * endpoint.
   */
  endpoints?: PlayerConnectionEndpoint[];
  /**
   * Access token that your game client must prepend to all traffic sent through player gateway.
   * Player gateway verifies identity and authorizes connection based on this token. This value is
   * empty when player gateway is disabled.
   */
  playerGatewayToken?: string;
  /**
   * When player gateway is enabled, this is the timestamp indicating when player gateway token
   * expires. Your game backend should call GetPlayerConnectionDetails to retrieve fresh connection
   * information for your game clients before this time. Format is a number expressed in Unix time
   * as milliseconds (for example "1469498468.057"). This value is empty when player gateway is
   * disabled.
   */
  expiration?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const playerConnectionDetailSchema: Schema<PlayerConnectionDetail> = s.object<PlayerConnectionDetail>(
  {
    playerId: s.optional(s.string()),
    endpoints: s.optional(s.array(s.lazy(() => playerConnectionEndpointSchema))),
    playerGatewayToken: s.optional(s.string()),
    expiration: s.optional(s.dateTime()),
    _keysMap: {
      playerId: "PlayerId",
      endpoints: "Endpoints",
      playerGatewayToken: "PlayerGatewayToken",
      expiration: "Expiration",
    },
  },
  { additionalProperties: s.json() },
);
