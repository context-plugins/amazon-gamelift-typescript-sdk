import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aliasSchema, type Alias } from "./alias.js";

export type DescribeAliasOutput = {
  alias?: Alias;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAliasOutputSchema: Schema<DescribeAliasOutput> = s.object<DescribeAliasOutput>(
  {
    alias: s.optional(s.lazy(() => aliasSchema)),
    _keysMap: {
      alias: "Alias",
    },
  },
  { additionalProperties: s.json() },
);
