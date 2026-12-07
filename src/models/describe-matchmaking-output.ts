import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchmakingTicketSchema, type MatchmakingTicket } from "./matchmaking-ticket.js";

export type DescribeMatchmakingOutput = {
  /** A collection of existing matchmaking ticket objects matching the request. */
  ticketList?: MatchmakingTicket[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMatchmakingOutputSchema: Schema<DescribeMatchmakingOutput> =
  s.object<DescribeMatchmakingOutput>(
    {
      ticketList: s.optional(s.array(s.lazy(() => matchmakingTicketSchema))),
      _keysMap: {
        ticketList: "TicketList",
      },
    },
    { additionalProperties: s.json() },
  );
