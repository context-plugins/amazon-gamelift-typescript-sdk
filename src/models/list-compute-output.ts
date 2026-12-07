import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeSchema, type Compute } from "./compute.js";

export type ListComputeOutput = {
  /** A list of compute resources in the specified fleet. */
  computeList?: Compute[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComputeOutputSchema: Schema<ListComputeOutput> = s.object<ListComputeOutput>(
  {
    computeList: s.optional(s.array(s.lazy(() => computeSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      computeList: "ComputeList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
