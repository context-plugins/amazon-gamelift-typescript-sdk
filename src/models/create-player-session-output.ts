import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playerSessionSchema, type PlayerSession } from "./player-session.js";

export type CreatePlayerSessionOutput = {
  playerSession?: PlayerSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPlayerSessionOutputSchema: Schema<CreatePlayerSessionOutput> =
  s.object<CreatePlayerSessionOutput>(
    {
      playerSession: s.optional(s.lazy(() => playerSessionSchema)),
      _keysMap: {
        playerSession: "PlayerSession",
      },
    },
    { additionalProperties: s.json() },
  );
