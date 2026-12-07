import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteOptionSchema, type DeleteOption } from "./delete-option.js";

export type DeleteGameServerGroupInput = {
  /** A unique identifier for the game server group. Use either the name or ARN value. */
  gameServerGroupName: string;
  /**
   * The type of delete to perform. Options include the following: SAFE_DELETE – (default)
   * Terminates the game server group and Amazon EC2 Auto Scaling group only when it has no game
   * servers that are in UTILIZED status. FORCE_DELETE – Terminates the game server group, including
   * all active game servers regardless of their utilization status, and the Amazon EC2 Auto Scaling
   * group. RETAIN – Does a safe delete of the game server group but retains the Amazon EC2 Auto
   * Scaling group as is.
   */
  deleteOption?: DeleteOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGameServerGroupInputSchema: Schema<DeleteGameServerGroupInput> =
  s.object<DeleteGameServerGroupInput>(
    {
      gameServerGroupName: s.string(),
      deleteOption: s.optional(s.lazy(() => deleteOptionSchema)),
      _keysMap: {
        gameServerGroupName: "GameServerGroupName",
        deleteOption: "DeleteOption",
      },
    },
    { additionalProperties: s.json() },
  );
