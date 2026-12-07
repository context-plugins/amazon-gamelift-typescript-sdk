import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamSessionSummarySchema, type StreamSessionSummary } from "./stream-session-summary.js";

export type ListStreamSessionsByAccountOutput = {
  /**
   * A collection of Amazon GameLift Streams stream sessions that are associated with a stream group
   * and returned in response to a list request. Each item includes stream session metadata and
   * status.
   */
  items?: StreamSessionSummary[];
  /**
   * A token that marks the start of the next sequential page of results. If an operation doesn't
   * return a token, you've reached the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamSessionsByAccountOutputSchema: Schema<ListStreamSessionsByAccountOutput> =
  s.object<ListStreamSessionsByAccountOutput>(
    {
      items: s.optional(s.array(s.lazy(() => streamSessionSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
