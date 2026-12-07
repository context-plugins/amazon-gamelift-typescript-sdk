import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameServerGroupSchema, type GameServerGroup } from "./game-server-group.js";

export type DeleteGameServerGroupOutput = {
  gameServerGroup?: GameServerGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGameServerGroupOutputSchema: Schema<DeleteGameServerGroupOutput> =
  s.object<DeleteGameServerGroupOutput>(
    {
      gameServerGroup: s.optional(s.lazy(() => gameServerGroupSchema)),
      _keysMap: {
        gameServerGroup: "GameServerGroup",
      },
    },
    { additionalProperties: s.json() },
  );
