import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aliasSchema, type Alias } from "./alias.js";

export type CreateAliasOutput = {
  alias?: Alias;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAliasOutputSchema: Schema<CreateAliasOutput> = s.object<CreateAliasOutput>(
  {
    alias: s.optional(s.lazy(() => aliasSchema)),
    _keysMap: {
      alias: "Alias",
    },
  },
  { additionalProperties: s.json() },
);
