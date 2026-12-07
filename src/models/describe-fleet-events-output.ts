import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

export type DescribeFleetEventsOutput = {
  /** A collection of objects containing event log entries for the specified fleet. */
  events?: Event[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetEventsOutputSchema: Schema<DescribeFleetEventsOutput> =
  s.object<DescribeFleetEventsOutput>(
    {
      events: s.optional(s.array(s.lazy(() => eventSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        events: "Events",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
