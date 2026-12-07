import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { healthCheckSchema, type HealthCheck } from "./health-check.js";
import {
  utilizationStatusUpdateGameServerInputSchema,
  type UtilizationStatusUpdateGameServerInput,
} from "./utilization-status-update-game-server-input.js";

export type UpdateGameServerInput = {
  /** A unique identifier for the game server group where the game server is running. */
  gameServerGroupName: string;
  /** A custom string that uniquely identifies the game server to update. */
  gameServerId: string;
  /**
   * A set of custom game server properties, formatted as a single string value. This data is passed
   * to a game client or service when it requests information on game servers.
   */
  gameServerData?: string;
  /**
   * Indicates if the game server is available or is currently hosting gameplay. You can update a
   * game server status from AVAILABLE to UTILIZED, but you can't change the status from UTILIZED to
   * AVAILABLE.
   */
  utilizationStatus?: UtilizationStatusUpdateGameServerInput;
  /**
   * Indicates health status of the game server. A request that includes this parameter updates the
   * game server's LastHealthCheckTime timestamp.
   */
  healthCheck?: HealthCheck;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGameServerInputSchema: Schema<UpdateGameServerInput> = s.object<UpdateGameServerInput>(
  {
    gameServerGroupName: s.string(),
    gameServerId: s.string(),
    gameServerData: s.optional(s.string()),
    utilizationStatus: s.optional(s.lazy(() => utilizationStatusUpdateGameServerInputSchema)),
    healthCheck: s.optional(s.lazy(() => healthCheckSchema)),
    _keysMap: {
      gameServerGroupName: "GameServerGroupName",
      gameServerId: "GameServerId",
      gameServerData: "GameServerData",
      utilizationStatus: "UtilizationStatus",
      healthCheck: "HealthCheck",
    },
  },
  { additionalProperties: s.json() },
);
