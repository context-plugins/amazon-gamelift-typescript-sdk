import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateMatchmakingRuleSetInput = {
  /**
   * A unique identifier for the matchmaking rule set. A matchmaking configuration identifies the
   * rule set it uses by this name value. Note that the rule set name is different from the optional
   * name field in the rule set body.
   */
  name: string;
  /**
   * A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in
   * JSON, but most elements support a description field.
   */
  ruleSetBody: string;
  /**
   * A list of labels to assign to the new matchmaking rule set resource. Tags are developer-defined
   * key-value pairs. Tagging Amazon Web Services resources is useful for resource management,
   * access management and cost allocation. For more information, see Tagging Amazon Web Services
   * Resources in the Amazon Web Services General Reference.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMatchmakingRuleSetInputSchema: Schema<CreateMatchmakingRuleSetInput> =
  s.object<CreateMatchmakingRuleSetInput>(
    {
      name: s.string(),
      ruleSetBody: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        name: "Name",
        ruleSetBody: "RuleSetBody",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
