import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameSessionQueueSchema, type GameSessionQueue } from "./game-session-queue.js";

export type CreateGameSessionQueueOutput = {
  gameSessionQueue?: GameSessionQueue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGameSessionQueueOutputSchema: Schema<CreateGameSessionQueueOutput> =
  s.object<CreateGameSessionQueueOutput>(
    {
      gameSessionQueue: s.optional(s.lazy(() => gameSessionQueueSchema)),
      _keysMap: {
        gameSessionQueue: "GameSessionQueue",
      },
    },
    { additionalProperties: s.json() },
  );
