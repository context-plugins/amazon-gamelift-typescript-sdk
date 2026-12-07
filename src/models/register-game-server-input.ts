import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterGameServerInput = {
  /** A unique identifier for the game server group where the game server is running. */
  gameServerGroupName: string;
  /**
   * A custom string that uniquely identifies the game server to register. Game server IDs are
   * developer-defined and must be unique across all game server groups in your Amazon Web Services
   * account.
   */
  gameServerId: string;
  /**
   * The unique identifier for the instance where the game server is running. This ID is available
   * in the instance metadata. EC2 instance IDs use a 17-character format, for example:
   * i-1234567890abcdef0.
   */
  instanceId: string;
  /**
   * Information that is needed to make inbound client connections to the game server. This might
   * include the IP address and port, DNS name, and other information.
   */
  connectionInfo?: string;
  /**
   * A set of custom game server properties, formatted as a single string value. This data is passed
   * to a game client or service when it requests information on game servers.
   */
  gameServerData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerGameServerInputSchema: Schema<RegisterGameServerInput> =
  s.object<RegisterGameServerInput>(
    {
      gameServerGroupName: s.string(),
      gameServerId: s.string(),
      instanceId: s.string(),
      connectionInfo: s.optional(s.string()),
      gameServerData: s.optional(s.string()),
      _keysMap: {
        gameServerGroupName: "GameServerGroupName",
        gameServerId: "GameServerId",
        instanceId: "InstanceId",
        connectionInfo: "ConnectionInfo",
        gameServerData: "GameServerData",
      },
    },
    { additionalProperties: s.json() },
  );
