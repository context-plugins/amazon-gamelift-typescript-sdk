import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gamePropertySchema, type GameProperty } from "./game-property.js";
import {
  playerGatewayStatusGameSessionSchema,
  type PlayerGatewayStatusGameSession,
} from "./player-gateway-status-game-session.js";
import {
  playerSessionCreationPolicySchema,
  type PlayerSessionCreationPolicy,
} from "./player-session-creation-policy.js";
import { statusGameSessionSchema, type StatusGameSession } from "./status-game-session.js";
import { statusReasonSchema, type StatusReason } from "./status-reason.js";

export type GameSession = {
  /**
   * An identifier for the game session that is unique across all regions. The value is always a
   * full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId?: string;
  /**
   * A descriptive label that is associated with a game session. Session names do not need to be
   * unique.
   */
  name?: string;
  /** A unique identifier for the fleet that the game session is running on. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) associated with the GameLift fleet that this game session is
   * running on.
   */
  fleetArn?: string;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /**
   * A time stamp indicating when this data object was terminated. Format is a number expressed in
   * Unix time as milliseconds (for example "1469498468.057").
   */
  terminationTime?: Date;
  /** Number of players currently in the game session. */
  currentPlayerSessionCount?: number;
  /** The maximum number of players that can be connected simultaneously to the game session. */
  maximumPlayerSessionCount?: number;
  /**
   * Current status of the game session. A game session must have an ACTIVE status to have player
   * sessions.
   */
  status?: StatusGameSession;
  /**
   * Provides additional information about game session status. INTERRUPTED -- The game session was
   * hosted on an EC2 Spot instance that was reclaimed, causing the active game session to be
   * stopped. TRIGGERED_ON_PROCESS_TERMINATE – The game session was stopped by calling
   * TerminateGameSession with the termination mode TRIGGER_ON_PROCESS_TERMINATE. FORCE_TERMINATED –
   * The game session was stopped by calling TerminateGameSession with the termination mode
   * FORCE_TERMINATE.
   */
  statusReason?: StatusReason;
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
  /** Indicates whether the game session is accepting new players. */
  playerSessionCreationPolicy?: PlayerSessionCreationPolicy;
  /**
   * A unique identifier for a player. This ID is used to enforce a resource protection policy (if
   * one exists), that limits the number of game sessions a player can create.
   */
  creatorId?: string;
  /**
   * A set of custom game session properties, formatted as a single string value. This data is
   * passed to a game server process with a request to start a new game session. For more
   * information, see Start a game session.
   */
  gameSessionData?: string;
  /**
   * Information about the matchmaking process that resulted in the game session, if matchmaking was
   * used. Data is in JSON syntax, formatted as a string. Information includes the matchmaker ID as
   * well as player attributes and team assignments. For more details on matchmaker data, see Match
   * Data. Matchmaker data is updated whenever new players are added during a successful backfill
   * (see StartMatchBackfill).
   */
  matchmakerData?: string;
  /**
   * The fleet location where the game session is running. This value might specify the fleet's home
   * Region or a remote location. Location is expressed as an Amazon Web Services Region code such
   * as us-west-2.
   */
  location?: string;
  /**
   * A descriptive label for the compute resource. The compute resource that is hosting the game
   * session. For EC2 fleets, this is the EC2 instance ID. For Container fleets, each game server
   * container group on a fleet instance is assigned a compute name. For Anywhere fleets, this is
   * the custom compute name.
   */
  computeName?: string;
  /**
   * Indicates whether player gateway is available for use for this game session. Note, even if a
   * fleet has PlayerGatewayMode configured as ENABLED, player gateway might not be available in a
   * specific location. For more information about locations where player gateway is supported, see
   * Amazon GameLift Servers service locations. Possible values include: ENABLED -- Player gateway
   * is available for routing player connections for this game session. DISABLED -- Player gateway
   * is not available for this game session.
   */
  playerGatewayStatus?: PlayerGatewayStatusGameSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameSessionSchema: Schema<GameSession> = s.object<GameSession>(
  {
    gameSessionId: s.optional(s.string()),
    name: s.optional(s.string()),
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    terminationTime: s.optional(s.dateTime()),
    currentPlayerSessionCount: s.optional(s.int()),
    maximumPlayerSessionCount: s.optional(s.int()),
    status: s.optional(s.lazy(() => statusGameSessionSchema)),
    statusReason: s.optional(s.lazy(() => statusReasonSchema)),
    gameProperties: s.optional(s.array(s.lazy(() => gamePropertySchema))),
    ipAddress: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    port: s.optional(s.int()),
    playerSessionCreationPolicy: s.optional(s.lazy(() => playerSessionCreationPolicySchema)),
    creatorId: s.optional(s.string()),
    gameSessionData: s.optional(s.string()),
    matchmakerData: s.optional(s.string()),
    location: s.optional(s.string()),
    computeName: s.optional(s.string()),
    playerGatewayStatus: s.optional(s.lazy(() => playerGatewayStatusGameSessionSchema)),
    _keysMap: {
      gameSessionId: "GameSessionId",
      name: "Name",
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      creationTime: "CreationTime",
      terminationTime: "TerminationTime",
      currentPlayerSessionCount: "CurrentPlayerSessionCount",
      maximumPlayerSessionCount: "MaximumPlayerSessionCount",
      status: "Status",
      statusReason: "StatusReason",
      gameProperties: "GameProperties",
      ipAddress: "IpAddress",
      dnsName: "DnsName",
      port: "Port",
      playerSessionCreationPolicy: "PlayerSessionCreationPolicy",
      creatorId: "CreatorId",
      gameSessionData: "GameSessionData",
      matchmakerData: "MatchmakerData",
      location: "Location",
      computeName: "ComputeName",
      playerGatewayStatus: "PlayerGatewayStatus",
    },
  },
  { additionalProperties: s.json() },
);
