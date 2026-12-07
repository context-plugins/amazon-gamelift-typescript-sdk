import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSummarySchema, type ApplicationSummary } from "./application-summary.js";

export type ListApplicationsOutput = {
  /**
   * A collection of Amazon GameLift Streams applications that are associated with the Amazon Web
   * Services account in use. Each item includes application metadata and status.
   */
  items?: ApplicationSummary[];
  /**
   * A token that marks the start of the next sequential page of results. If an operation doesn't
   * return a token, you've reached the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsOutputSchema: Schema<ListApplicationsOutput> = s.object<ListApplicationsOutput>(
  {
    items: s.optional(s.array(s.lazy(() => applicationSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
