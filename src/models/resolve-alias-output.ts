import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResolveAliasOutput = {
  /** The fleet identifier that the alias is pointing to. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) associated with the GameLift fleet resource that this alias
   * points to.
   */
  fleetArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolveAliasOutputSchema: Schema<ResolveAliasOutput> = s.object<ResolveAliasOutput>(
  {
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      fleetArn: "FleetArn",
    },
  },
  { additionalProperties: s.json() },
);
