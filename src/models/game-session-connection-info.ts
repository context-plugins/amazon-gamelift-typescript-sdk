import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchedPlayerSessionSchema, type MatchedPlayerSession } from "./matched-player-session.js";
import {
  playerGatewayStatusGameSessionConnectionInfoSchema,
  type PlayerGatewayStatusGameSessionConnectionInfo,
} from "./player-gateway-status-game-session-connection-info.js";

export type GameSessionConnectionInfo = {
  /**
   * An identifier for the game session that is unique across all regions. The value is always a
   * full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionArn?: string;
  /**
   * The IP address of the game session. To connect to a Amazon GameLift Servers game server, an app
   * needs both the IP address and port number.
   */
  ipAddress?: string;
  /**
   * The DNS identifier assigned to the instance that is running the game session. Values have the
   * following format: TLS-enabled fleets: ..amazongamelift.com. Non-TLS-enabled fleets:
   * ec2-.compute.amazonaws.com. (See Amazon EC2 Instance IP Addressing.) When connecting to a game
   * session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.
   */
  dnsName?: string;
  /**
   * The port number for the game session. To connect to a Amazon GameLift Servers game server, an
   * app needs both the IP address and port number.
   */
  port?: number;
  /**
   * A collection of player session IDs, one for each player ID that was included in the original
   * matchmaking request.
   */
  matchedPlayerSessions?: MatchedPlayerSession[];
  /**
   * The current status of player gateway for the game session. Note, even if a fleet has
   * PlayerGatewayMode configured as ENABLED, player gateway might not be available in a specific
   * location. For more information about locations where player gateway is supported, see supported
   * locations. Possible values include: ENABLED -- Player gateway is available for this game
   * session. DISABLED -- Player gateway is not available for this game session.
   */
  playerGatewayStatus?: PlayerGatewayStatusGameSessionConnectionInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameSessionConnectionInfoSchema: Schema<GameSessionConnectionInfo> =
  s.object<GameSessionConnectionInfo>(
    {
      gameSessionArn: s.optional(s.string()),
      ipAddress: s.optional(s.string()),
      dnsName: s.optional(s.string()),
      port: s.optional(s.int()),
      matchedPlayerSessions: s.optional(s.array(s.lazy(() => matchedPlayerSessionSchema))),
      playerGatewayStatus: s.optional(s.lazy(() => playerGatewayStatusGameSessionConnectionInfoSchema)),
      _keysMap: {
        gameSessionArn: "GameSessionArn",
        ipAddress: "IpAddress",
        dnsName: "DnsName",
        port: "Port",
        matchedPlayerSessions: "MatchedPlayerSessions",
        playerGatewayStatus: "PlayerGatewayStatus",
      },
    },
    { additionalProperties: s.json() },
  );
