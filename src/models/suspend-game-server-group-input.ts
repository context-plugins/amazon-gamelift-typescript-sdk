import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suspendActionSchema, type SuspendAction } from "./suspend-action.js";

export type SuspendGameServerGroupInput = {
  /** A unique identifier for the game server group. Use either the name or ARN value. */
  gameServerGroupName: string;
  /** The activity to suspend for this game server group. */
  suspendActions: SuspendAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suspendGameServerGroupInputSchema: Schema<SuspendGameServerGroupInput> =
  s.object<SuspendGameServerGroupInput>(
    {
      gameServerGroupName: s.string(),
      suspendActions: s.array(s.lazy(() => suspendActionSchema)),
      _keysMap: {
        gameServerGroupName: "GameServerGroupName",
        suspendActions: "SuspendActions",
      },
    },
    { additionalProperties: s.json() },
  );
