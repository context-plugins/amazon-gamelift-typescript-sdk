import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchmakingTicketSchema, type MatchmakingTicket } from "./matchmaking-ticket.js";

export type StartMatchBackfillOutput = {
  matchmakingTicket?: MatchmakingTicket;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMatchBackfillOutputSchema: Schema<StartMatchBackfillOutput> =
  s.object<StartMatchBackfillOutput>(
    {
      matchmakingTicket: s.optional(s.lazy(() => matchmakingTicketSchema)),
      _keysMap: {
        matchmakingTicket: "MatchmakingTicket",
      },
    },
    { additionalProperties: s.json() },
  );
