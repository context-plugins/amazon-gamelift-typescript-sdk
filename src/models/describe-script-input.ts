import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeScriptInput = {
  /**
   * A unique identifier for the Realtime script to retrieve properties for. You can use either the
   * script ID or ARN value.
   */
  scriptId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScriptInputSchema: Schema<DescribeScriptInput> = s.object<DescribeScriptInput>(
  {
    scriptId: s.string(),
    _keysMap: {
      scriptId: "ScriptId",
    },
  },
  { additionalProperties: s.json() },
);
