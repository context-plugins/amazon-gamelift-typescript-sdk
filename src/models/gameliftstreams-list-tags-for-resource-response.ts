import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GameliftstreamsListTagsForResourceResponse = {
  /** A collection of tags that have been assigned to the specified resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameliftstreamsListTagsForResourceResponseSchema: Schema<GameliftstreamsListTagsForResourceResponse> =
  s.object<GameliftstreamsListTagsForResourceResponse>(
    {
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
