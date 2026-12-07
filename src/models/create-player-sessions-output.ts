import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playerSessionSchema, type PlayerSession } from "./player-session.js";

export type CreatePlayerSessionsOutput = {
  /** A collection of player session objects created for the added players. */
  playerSessions?: PlayerSession[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPlayerSessionsOutputSchema: Schema<CreatePlayerSessionsOutput> =
  s.object<CreatePlayerSessionsOutput>(
    {
      playerSessions: s.optional(s.array(s.lazy(() => playerSessionSchema))),
      _keysMap: {
        playerSessions: "PlayerSessions",
      },
    },
    { additionalProperties: s.json() },
  );
