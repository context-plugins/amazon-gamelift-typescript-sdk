import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeMatchmakingInput = {
  /** A unique identifier for a matchmaking ticket. You can include up to 10 ID values. */
  ticketIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMatchmakingInputSchema: Schema<DescribeMatchmakingInput> =
  s.object<DescribeMatchmakingInput>(
    {
      ticketIds: s.array(s.string()),
      _keysMap: {
        ticketIds: "TicketIds",
      },
    },
    { additionalProperties: s.json() },
  );
