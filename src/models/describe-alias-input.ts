import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAliasInput = {
  /**
   * The unique identifier for the fleet alias that you want to retrieve. You can use either the
   * alias ID or ARN value.
   */
  aliasId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAliasInputSchema: Schema<DescribeAliasInput> = s.object<DescribeAliasInput>(
  {
    aliasId: s.string(),
    _keysMap: {
      aliasId: "AliasId",
    },
  },
  { additionalProperties: s.json() },
);
