import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagsRequest = {
  /**
   * A list of tags, in the form of key-value pairs, to assign to the specified Amazon GameLift
   * Streams resource.
   */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRequestSchema: Schema<TagsRequest> = s.object<TagsRequest>(
  {
    tags: s.record(s.string(), s.string()),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
