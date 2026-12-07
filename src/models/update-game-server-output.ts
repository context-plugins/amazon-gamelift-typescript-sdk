import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameServerSchema, type GameServer } from "./game-server.js";

export type UpdateGameServerOutput = {
  gameServer?: GameServer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGameServerOutputSchema: Schema<UpdateGameServerOutput> = s.object<UpdateGameServerOutput>(
  {
    gameServer: s.optional(s.lazy(() => gameServerSchema)),
    _keysMap: {
      gameServer: "GameServer",
    },
  },
  { additionalProperties: s.json() },
);
