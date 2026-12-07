import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Resolution = {
  /**
   * The width of the stream session's virtual monitor, in pixels. The value must be an even number.
   */
  width: number;
  /**
   * The height of the stream session's virtual monitor, in pixels. The value must be an even
   * number.
   */
  height: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolutionSchema: Schema<Resolution> = s.object<Resolution>(
  {
    width: s.int(),
    height: s.int(),
    _keysMap: {
      width: "Width",
      height: "Height",
    },
  },
  { additionalProperties: s.json() },
);
