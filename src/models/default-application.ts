import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DefaultApplication = {
  /** An ID that uniquely identifies the application resource. Example ID: a-9ZY8X7Wv6. */
  id?: string;
  /**
   * An Amazon Resource Name (ARN) that uniquely identifies the application resource. Example ARN:
   * arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultApplicationSchema: Schema<DefaultApplication> = s.object<DefaultApplication>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
