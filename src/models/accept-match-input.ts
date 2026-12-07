import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceptanceTypeSchema, type AcceptanceType } from "./acceptance-type.js";

export type AcceptMatchInput = {
  /**
   * A unique identifier for a matchmaking ticket. The ticket must be in status REQUIRES_ACCEPTANCE;
   * otherwise this request will fail.
   */
  ticketId: string;
  /**
   * A unique identifier for a player delivering the response. This parameter can include one or
   * multiple player IDs.
   */
  playerIds: string[];
  /** Player response to the proposed match. */
  acceptanceType: AcceptanceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptMatchInputSchema: Schema<AcceptMatchInput> = s.object<AcceptMatchInput>(
  {
    ticketId: s.string(),
    playerIds: s.array(s.string()),
    acceptanceType: acceptanceTypeSchema,
    _keysMap: {
      ticketId: "TicketId",
      playerIds: "PlayerIds",
      acceptanceType: "AcceptanceType",
    },
  },
  { additionalProperties: s.json() },
);
