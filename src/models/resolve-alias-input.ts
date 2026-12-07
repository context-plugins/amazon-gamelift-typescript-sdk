import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResolveAliasInput = {
  /**
   * The unique identifier of the alias that you want to retrieve a fleet ID for. You can use either
   * the alias ID or ARN value.
   */
  aliasId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolveAliasInputSchema: Schema<ResolveAliasInput> = s.object<ResolveAliasInput>(
  {
    aliasId: s.string(),
    _keysMap: {
      aliasId: "AliasId",
    },
  },
  { additionalProperties: s.json() },
);
