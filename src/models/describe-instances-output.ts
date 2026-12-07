import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";

export type DescribeInstancesOutput = {
  /** A collection of objects containing properties for each instance returned. */
  instances?: Instance[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstancesOutputSchema: Schema<DescribeInstancesOutput> =
  s.object<DescribeInstancesOutput>(
    {
      instances: s.optional(s.array(s.lazy(() => instanceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instances: "Instances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
