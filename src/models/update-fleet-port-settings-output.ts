import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateFleetPortSettingsOutput = {
  /** A unique identifier for the fleet that was updated. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFleetPortSettingsOutputSchema: Schema<UpdateFleetPortSettingsOutput> =
  s.object<UpdateFleetPortSettingsOutput>(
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
