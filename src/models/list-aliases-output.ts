import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aliasSchema, type Alias } from "./alias.js";

export type ListAliasesOutput = {
  /** A collection of alias resources that match the request parameters. */
  aliases?: Alias[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAliasesOutputSchema: Schema<ListAliasesOutput> = s.object<ListAliasesOutput>(
  {
    aliases: s.optional(s.array(s.lazy(() => aliasSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      aliases: "Aliases",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
