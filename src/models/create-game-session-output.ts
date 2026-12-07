import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameSessionSchema, type GameSession } from "./game-session.js";

export type CreateGameSessionOutput = {
  gameSession?: GameSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGameSessionOutputSchema: Schema<CreateGameSessionOutput> =
  s.object<CreateGameSessionOutput>(
    {
      gameSession: s.optional(s.lazy(() => gameSessionSchema)),
      _keysMap: {
        gameSession: "GameSession",
      },
    },
    { additionalProperties: s.json() },
  );
