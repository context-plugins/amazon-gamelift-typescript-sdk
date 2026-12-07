import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamGroupSummarySchema, type StreamGroupSummary } from "./stream-group-summary.js";

export type ListStreamGroupsOutput = {
  /**
   * A collection of Amazon GameLift Streams stream groups that are associated with the Amazon Web
   * Services account in use. Each item includes stream group metadata and status, but doesn't
   * include capacity information.
   */
  items?: StreamGroupSummary[];
  /**
   * A token that marks the start of the next sequential page of results. If an operation doesn't
   * return a token, you've reached the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamGroupsOutputSchema: Schema<ListStreamGroupsOutput> = s.object<ListStreamGroupsOutput>(
  {
    items: s.optional(s.array(s.lazy(() => streamGroupSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
