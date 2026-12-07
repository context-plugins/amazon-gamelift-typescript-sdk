import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameSessionSchema, type GameSession } from "./game-session.js";

export type UpdateGameSessionOutput = {
  gameSession?: GameSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGameSessionOutputSchema: Schema<UpdateGameSessionOutput> =
  s.object<UpdateGameSessionOutput>(
    {
      gameSession: s.optional(s.lazy(() => gameSessionSchema)),
      _keysMap: {
        gameSession: "GameSession",
      },
    },
    { additionalProperties: s.json() },
  );
