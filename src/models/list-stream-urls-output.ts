import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamUrlSummarySchema, type StreamUrlSummary } from "./stream-url-summary.js";

export type ListStreamUrlsOutput = {
  /**
   * A collection of stream URL summaries. Each summary includes the identity, status, and usage of
   * the stream URL, but not its full configuration.
   */
  items?: StreamUrlSummary[];
  /**
   * A token that marks the start of the next sequential page of results. If an operation doesn't
   * return a token, you've reached the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamUrlsOutputSchema: Schema<ListStreamUrlsOutput> = s.object<ListStreamUrlsOutput>(
  {
    items: s.optional(s.array(s.lazy(() => streamUrlSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
