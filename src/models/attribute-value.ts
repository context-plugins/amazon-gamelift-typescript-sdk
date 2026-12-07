import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributeValue = {
  /** For single string values. Maximum string length is 100 characters. */
  s?: string;
  /** For number values, expressed as double. */
  n?: number;
  /**
   * For a list of up to 100 strings. Maximum length for each string is 100 characters. Duplicate
   * values are not recognized; all occurrences of the repeated value after the first of a repeated
   * value are ignored.
   */
  sl?: string[];
  /**
   * For a map of up to 10 data type:value pairs. Maximum length for each string value is 100
   * characters.
   */
  sdm?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeValueSchema: Schema<AttributeValue> = s.object<AttributeValue>(
  {
    s: s.optional(s.string()),
    n: s.optional(s.float64()),
    sl: s.optional(s.array(s.string())),
    sdm: s.optional(s.record(s.string(), s.float64())),
    _keysMap: {
      s: "S",
      n: "N",
      sl: "SL",
      sdm: "SDM",
    },
  },
  { additionalProperties: s.json() },
);
