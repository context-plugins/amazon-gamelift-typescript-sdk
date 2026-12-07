import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gamePropertySchema, type GameProperty } from "./game-property.js";
import { placedPlayerSessionSchema, type PlacedPlayerSession } from "./placed-player-session.js";
import {
  playerGatewayStatusGameSessionPlacementSchema,
  type PlayerGatewayStatusGameSessionPlacement,
} from "./player-gateway-status-game-session-placement.js";
import { playerLatencySchema, type PlayerLatency } from "./player-latency.js";
import {
  priorityConfigurationOverrideSchema,
  type PriorityConfigurationOverride,
} from "./priority-configuration-override.js";
import {
  statusGameSessionPlacementSchema,
  type StatusGameSessionPlacement,
} from "./status-game-session-placement.js";

export type GameSessionPlacement = {
  /** A unique identifier for a game session placement. */
  placementId?: string;
  /**
   * A descriptive label that is associated with game session queue. Queue names must be unique
   * within each Region.
   */
  gameSessionQueueName?: string;
  /**
   * Current status of the game session placement request. PENDING -- The placement request is in
   * the queue waiting to be processed. Game session properties are not yet final. FULFILLED -- A
   * new game session has been successfully placed. Game session properties are now final. CANCELLED
   * -- The placement request was canceled. TIMED_OUT -- A new game session was not successfully
   * created before the time limit expired. You can resubmit the placement request as needed. FAILED
   * -- Amazon GameLift Servers is not able to complete the process of placing the game session.
   * Common reasons are the game session te
   */
  status?: StatusGameSessionPlacement;
  /**
   * A set of key-value pairs that can store custom data in a game session. For example: {"Key":
   * "difficulty", "Value": "novice"}. Avoid using periods (".") in property keys if you plan to
   * search for game sessions by properties. Property keys containing periods cannot be searched and
   * will be filtered out from search results due to search index limitations. If you use
   * SearchGameSessions API, there is a limit of 500 game property keys across all game sessions and
   * all fleets per region. If the limit is exceeded, there will potentially be game session entries
   * missing from SearchGameSessions API results
   */
  gameProperties?: GameProperty[];
  /** The maximum number of players that can be connected simultaneously to the game session. */
  maximumPlayerSessionCount?: number;
  /**
   * A descriptive label that is associated with a game session. Session names do not need to be
   * unique.
   */
  gameSessionName?: string;
  /**
   * An identifier for the game session that is unique across all regions. The value is always a
   * full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///. This value is the same as GameSessionArn. This value isn't
   * final until placement status is FULFILLED.
   */
  gameSessionId?: string;
  /**
   * An identifier for the game session that is unique across all regions. The value is always a
   * full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///. This value is the same as GameSessionId. This value isn't
   * final until placement status is FULFILLED.
   */
  gameSessionArn?: string;
  /**
   * Name of the Region where the game session created by this placement request is running. This
   * value isn't final until placement status is FULFILLED.
   */
  gameSessionRegion?: string;
  /**
   * A set of values, expressed in milliseconds, that indicates the amount of latency that a player
   * experiences when connected to a fleet location (Amazon Web Services Regions or custom locations
   * for Amazon GameLift Servers Anywhere fleets).
   */
  playerLatencies?: PlayerLatency[];
  /**
   * Time stamp indicating when this request was placed in the queue. Format is a number expressed
   * in Unix time as milliseconds (for example "1469498468.057").
   */
  startTime?: Date;
  /** Time stamp indicating when this request was completed, canceled, or timed out. */
  endTime?: Date;
  /**
   * The IP address of the game session. To connect to a Amazon GameLift Servers game server, an app
   * needs both the IP address and port number. This value isn't final until placement status is
   * FULFILLED.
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
   * app needs both the IP address and port number. This value isn't final until placement status is
   * FULFILLED.
   */
  port?: number;
  /**
   * A collection of information on player sessions created in response to the game session
   * placement request. These player sessions are created only after a new game session is
   * successfully placed (placement status is FULFILLED). This information includes the player ID,
   * provided in the placement request, and a corresponding player session ID.
   */
  placedPlayerSessions?: PlacedPlayerSession[];
  /**
   * A set of custom game session properties, formatted as a single string value. This data is
   * passed to a game server process with a request to start a new game session. For more
   * information, see Start a game session.
   */
  gameSessionData?: string;
  /**
   * Information on the matchmaking process for this game. Data is in JSON syntax, formatted as a
   * string. It identifies the matchmaking configuration used to create the match, and contains data
   * on all players assigned to the match, including player attributes and team assignments. For
   * more details on matchmaker data, see Match Data.
   */
  matchmakerData?: string;
  priorityConfigurationOverride?: PriorityConfigurationOverride;
  /**
   * The current status of player gateway for the game session placement. Note, even if a fleet has
   * PlayerGatewayMode configured as ENABLED, player gateway might not be available in a specific
   * location. For more information about locations where player gateway is supported, see Amazon
   * GameLift Servers service locations. Possible values include: ENABLED -- Player gateway is
   * available for this game session placement. DISABLED -- Player gateway is not available for this
   * game session placement.
   */
  playerGatewayStatus?: PlayerGatewayStatusGameSessionPlacement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameSessionPlacementSchema: Schema<GameSessionPlacement> = s.object<GameSessionPlacement>(
  {
    placementId: s.optional(s.string()),
    gameSessionQueueName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusGameSessionPlacementSchema)),
    gameProperties: s.optional(s.array(s.lazy(() => gamePropertySchema))),
    maximumPlayerSessionCount: s.optional(s.int()),
    gameSessionName: s.optional(s.string()),
    gameSessionId: s.optional(s.string()),
    gameSessionArn: s.optional(s.string()),
    gameSessionRegion: s.optional(s.string()),
    playerLatencies: s.optional(s.array(s.lazy(() => playerLatencySchema))),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    ipAddress: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    port: s.optional(s.int()),
    placedPlayerSessions: s.optional(s.array(s.lazy(() => placedPlayerSessionSchema))),
    gameSessionData: s.optional(s.string()),
    matchmakerData: s.optional(s.string()),
    priorityConfigurationOverride: s.optional(s.lazy(() => priorityConfigurationOverrideSchema)),
    playerGatewayStatus: s.optional(s.lazy(() => playerGatewayStatusGameSessionPlacementSchema)),
    _keysMap: {
      placementId: "PlacementId",
      gameSessionQueueName: "GameSessionQueueName",
      status: "Status",
      gameProperties: "GameProperties",
      maximumPlayerSessionCount: "MaximumPlayerSessionCount",
      gameSessionName: "GameSessionName",
      gameSessionId: "GameSessionId",
      gameSessionArn: "GameSessionArn",
      gameSessionRegion: "GameSessionRegion",
      playerLatencies: "PlayerLatencies",
      startTime: "StartTime",
      endTime: "EndTime",
      ipAddress: "IpAddress",
      dnsName: "DnsName",
      port: "Port",
      placedPlayerSessions: "PlacedPlayerSessions",
      gameSessionData: "GameSessionData",
      matchmakerData: "MatchmakerData",
      priorityConfigurationOverride: "PriorityConfigurationOverride",
      playerGatewayStatus: "PlayerGatewayStatus",
    },
  },
  { additionalProperties: s.json() },
);
