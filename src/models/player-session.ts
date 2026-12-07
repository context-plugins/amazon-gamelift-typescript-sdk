import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusPlayerSessionSchema, type StatusPlayerSession } from "./status-player-session.js";

export type PlayerSession = {
  /** A unique identifier for a player session. */
  playerSessionId?: string;
  /** A unique identifier for a player that is associated with this player session. */
  playerId?: string;
  /**
   * An identifier for the game session that is unique across all regions that the player session is
   * connected to. The value is always a full ARN in the following format: For Home Region game
   * session - arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId?: string;
  /** A unique identifier for the fleet that the player's game session is running on. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) associated with the GameLift fleet that the player's game
   * session is running on.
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
  /**
   * Current status of the player session. Possible player session statuses include the following:
   * RESERVED -- The player session request has been received, but the player has not yet connected
   * to the server process and/or been validated. ACTIVE -- The player has been validated by the
   * server process and is currently connected. COMPLETED -- The player connection has been dropped.
   * TIMEDOUT -- A player session request was received, but the player did not connect and/or was
   * not validated within the timeout limit (60 seconds).
   */
  status?: StatusPlayerSession;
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
   * Port number for the game session. To connect to a Amazon GameLift Servers server process, an
   * app needs both the IP address and port number.
   */
  port?: number;
  /**
   * Developer-defined information related to a player. Amazon GameLift Servers does not use this
   * data, so it can be formatted as needed for use in the game.
   */
  playerData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const playerSessionSchema: Schema<PlayerSession> = s.object<PlayerSession>(
  {
    playerSessionId: s.optional(s.string()),
    playerId: s.optional(s.string()),
    gameSessionId: s.optional(s.string()),
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    terminationTime: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusPlayerSessionSchema)),
    ipAddress: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    port: s.optional(s.int()),
    playerData: s.optional(s.string()),
    _keysMap: {
      playerSessionId: "PlayerSessionId",
      playerId: "PlayerId",
      gameSessionId: "GameSessionId",
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      creationTime: "CreationTime",
      terminationTime: "TerminationTime",
      status: "Status",
      ipAddress: "IpAddress",
      dnsName: "DnsName",
      port: "Port",
      playerData: "PlayerData",
    },
  },
  { additionalProperties: s.json() },
);
