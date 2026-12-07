import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingStrategySchema, type RoutingStrategy } from "./routing-strategy.js";

export type Alias = {
  /** A unique identifier for the alias. Alias IDs are unique within a Region. */
  aliasId?: string;
  /** A descriptive label that is associated with an alias. Alias names do not need to be unique. */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers alias resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::alias/alias-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912. In a GameLift alias ARN,
   * the resource ID matches the alias ID value.
   */
  aliasArn?: string;
  /** A human-readable description of an alias. */
  description?: string;
  routingStrategy?: RoutingStrategy;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /**
   * The time that this data object was last modified. Format is a number expressed in Unix time as
   * milliseconds (for example "1469498468.057").
   */
  lastUpdatedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aliasSchema: Schema<Alias> = s.object<Alias>(
  {
    aliasId: s.optional(s.string()),
    name: s.optional(s.string()),
    aliasArn: s.optional(s.string()),
    description: s.optional(s.string()),
    routingStrategy: s.optional(s.lazy(() => routingStrategySchema)),
    creationTime: s.optional(s.dateTime()),
    lastUpdatedTime: s.optional(s.dateTime()),
    _keysMap: {
      aliasId: "AliasId",
      name: "Name",
      aliasArn: "AliasArn",
      description: "Description",
      routingStrategy: "RoutingStrategy",
      creationTime: "CreationTime",
      lastUpdatedTime: "LastUpdatedTime",
    },
  },
  { additionalProperties: s.json() },
);
