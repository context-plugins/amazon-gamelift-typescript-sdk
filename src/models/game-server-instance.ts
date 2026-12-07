import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceStatusGameServerInstanceSchema,
  type InstanceStatusGameServerInstance,
} from "./instance-status-game-server-instance.js";

export type GameServerInstance = {
  /**
   * A developer-defined identifier for the game server group that includes the game server
   * instance. The name is unique for each Region in each Amazon Web Services account.
   */
  gameServerGroupName?: string;
  /**
   * A generated unique identifier for the game server group that includes the game server instance.
   */
  gameServerGroupArn?: string;
  /**
   * The unique identifier for the instance where the game server is running. This ID is available
   * in the instance metadata. EC2 instance IDs use a 17-character format, for example:
   * i-1234567890abcdef0.
   */
  instanceId?: string;
  /** Current status of the game server instance */
  instanceStatus?: InstanceStatusGameServerInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameServerInstanceSchema: Schema<GameServerInstance> = s.object<GameServerInstance>(
  {
    gameServerGroupName: s.optional(s.string()),
    gameServerGroupArn: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    instanceStatus: s.optional(s.lazy(() => instanceStatusGameServerInstanceSchema)),
    _keysMap: {
      gameServerGroupName: "GameServerGroupName",
      gameServerGroupArn: "GameServerGroupArn",
      instanceId: "InstanceId",
      instanceStatus: "InstanceStatus",
    },
  },
  { additionalProperties: s.json() },
);
