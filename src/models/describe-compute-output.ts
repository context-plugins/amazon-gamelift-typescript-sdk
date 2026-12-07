import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeSchema, type Compute } from "./compute.js";

export type DescribeComputeOutput = {
  compute?: Compute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComputeOutputSchema: Schema<DescribeComputeOutput> = s.object<DescribeComputeOutput>(
  {
    compute: s.optional(s.lazy(() => computeSchema)),
    _keysMap: {
      compute: "Compute",
    },
  },
  { additionalProperties: s.json() },
);
