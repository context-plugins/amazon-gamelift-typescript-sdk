import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { claimStatusSchema, type ClaimStatus } from "./claim-status.js";
import { utilizationStatusSchema, type UtilizationStatus } from "./utilization-status.js";

export type GameServer = {
  /** A unique identifier for the game server group where the game server is running. */
  gameServerGroupName?: string;
  /** The ARN identifier for the game server group where the game server is located. */
  gameServerGroupArn?: string;
  /**
   * A custom string that uniquely identifies the game server. Game server IDs are developer-defined
   * and are unique across all game server groups in an Amazon Web Services account.
   */
  gameServerId?: string;
  /**
   * The unique identifier for the instance where the game server is running. This ID is available
   * in the instance metadata. EC2 instance IDs use a 17-character format, for example:
   * i-1234567890abcdef0.
   */
  instanceId?: string;
  /**
   * The port and IP address that must be used to establish a client connection to the game server.
   */
  connectionInfo?: string;
  /**
   * A set of custom game server properties, formatted as a single string value. This data is passed
   * to a game client or service when it requests information on game servers.
   */
  gameServerData?: string;
  /**
   * Indicates when an available game server has been reserved for gameplay but has not yet started
   * hosting a game. Once it is claimed, the game server remains in CLAIMED status for a maximum of
   * one minute. During this time, game clients connect to the game server to start the game and
   * trigger the game server to update its utilization status. After one minute, the game server
   * claim status reverts to null.
   */
  claimStatus?: ClaimStatus;
  /**
   * Indicates whether the game server is currently available for new games or is busy. Possible
   * statuses include: AVAILABLE - The game server is available to be claimed. A game server that
   * has been claimed remains in this status until it reports game hosting activity. UTILIZED - The
   * game server is currently hosting a game session with players.
   */
  utilizationStatus?: UtilizationStatus;
  /**
   * Timestamp that indicates when the game server registered. The format is a number expressed in
   * Unix time as milliseconds (for example "1469498468.057").
   */
  registrationTime?: Date;
  /**
   * Timestamp that indicates the last time the game server was claimed. The format is a number
   * expressed in Unix time as milliseconds (for example "1469498468.057"). This value is used to
   * calculate when a claimed game server's status should revert to null.
   */
  lastClaimTime?: Date;
  /**
   * Timestamp that indicates the last time the game server was updated with health status. The
   * format is a number expressed in Unix time as milliseconds (for example "1469498468.057"). After
   * game server registration, this property is only changed when a game server update specifies a
   * health check value.
   */
  lastHealthCheckTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameServerSchema: Schema<GameServer> = s.object<GameServer>(
  {
    gameServerGroupName: s.optional(s.string()),
    gameServerGroupArn: s.optional(s.string()),
    gameServerId: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    connectionInfo: s.optional(s.string()),
    gameServerData: s.optional(s.string()),
    claimStatus: s.optional(s.lazy(() => claimStatusSchema)),
    utilizationStatus: s.optional(s.lazy(() => utilizationStatusSchema)),
    registrationTime: s.optional(s.dateTime()),
    lastClaimTime: s.optional(s.dateTime()),
    lastHealthCheckTime: s.optional(s.dateTime()),
    _keysMap: {
      gameServerGroupName: "GameServerGroupName",
      gameServerGroupArn: "GameServerGroupArn",
      gameServerId: "GameServerId",
      instanceId: "InstanceId",
      connectionInfo: "ConnectionInfo",
      gameServerData: "GameServerData",
      claimStatus: "ClaimStatus",
      utilizationStatus: "UtilizationStatus",
      registrationTime: "RegistrationTime",
      lastClaimTime: "LastClaimTime",
      lastHealthCheckTime: "LastHealthCheckTime",
    },
  },
  { additionalProperties: s.json() },
);
