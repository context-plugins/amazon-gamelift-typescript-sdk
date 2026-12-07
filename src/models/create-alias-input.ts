import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingStrategySchema, type RoutingStrategy } from "./routing-strategy.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateAliasInput = {
  /** A descriptive label that is associated with an alias. Alias names do not need to be unique. */
  name: string;
  /** A human-readable description of the alias. */
  description?: string;
  routingStrategy: RoutingStrategy;
  /**
   * A list of labels to assign to the new alias resource. Tags are developer-defined key-value
   * pairs. Tagging Amazon Web Services resources is useful for resource management, access
   * management and cost allocation. For more information, see Tagging Amazon Web Services Resources
   * in the Amazon Web Services General Reference.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAliasInputSchema: Schema<CreateAliasInput> = s.object<CreateAliasInput>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    routingStrategy: routingStrategySchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      name: "Name",
      description: "Description",
      routingStrategy: "RoutingStrategy",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
