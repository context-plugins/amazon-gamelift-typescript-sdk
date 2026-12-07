import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scriptSchema, type Script } from "./script.js";

export type DescribeScriptOutput = {
  script?: Script;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScriptOutputSchema: Schema<DescribeScriptOutput> = s.object<DescribeScriptOutput>(
  {
    script: s.optional(s.lazy(() => scriptSchema)),
    _keysMap: {
      script: "Script",
    },
  },
  { additionalProperties: s.json() },
);
