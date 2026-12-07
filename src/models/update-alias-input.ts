import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingStrategySchema, type RoutingStrategy } from "./routing-strategy.js";

export type UpdateAliasInput = {
  /**
   * A unique identifier for the alias that you want to update. You can use either the alias ID or
   * ARN value.
   */
  aliasId: string;
  /** A descriptive label that is associated with an alias. Alias names do not need to be unique. */
  name?: string;
  /** A human-readable description of the alias. */
  description?: string;
  routingStrategy?: RoutingStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAliasInputSchema: Schema<UpdateAliasInput> = s.object<UpdateAliasInput>(
  {
    aliasId: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    routingStrategy: s.optional(s.lazy(() => routingStrategySchema)),
    _keysMap: {
      aliasId: "AliasId",
      name: "Name",
      description: "Description",
      routingStrategy: "RoutingStrategy",
    },
  },
  { additionalProperties: s.json() },
);
