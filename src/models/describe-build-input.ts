import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeBuildInput = {
  /**
   * A unique identifier for the build to retrieve properties for. You can use either the build ID
   * or ARN value.
   */
  buildId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBuildInputSchema: Schema<DescribeBuildInput> = s.object<DescribeBuildInput>(
  {
    buildId: s.string(),
    _keysMap: {
      buildId: "BuildId",
    },
  },
  { additionalProperties: s.json() },
);
