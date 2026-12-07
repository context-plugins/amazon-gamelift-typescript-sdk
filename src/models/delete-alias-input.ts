import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAliasInput = {
  /**
   * A unique identifier of the alias that you want to delete. You can use either the alias ID or
   * ARN value.
   */
  aliasId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAliasInputSchema: Schema<DeleteAliasInput> = s.object<DeleteAliasInput>(
  {
    aliasId: s.string(),
    _keysMap: {
      aliasId: "AliasId",
    },
  },
  { additionalProperties: s.json() },
);
