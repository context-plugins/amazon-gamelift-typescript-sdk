import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationStateSchema, type LocationState } from "./location-state.js";

export type CreateFleetLocationsOutput = {
  /** A unique identifier for the fleet that was updated with new locations. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /**
   * The remote locations that are being added to the fleet, and the life-cycle status of each
   * location. For new locations, the status is set to NEW. During location creation, Amazon
   * GameLift Servers updates each location's status as instances are deployed there and prepared
   * for game hosting. This list does not include the fleet home Region or any remote locations that
   * were already added to the fleet.
   */
  locationStates?: LocationState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetLocationsOutputSchema: Schema<CreateFleetLocationsOutput> =
  s.object<CreateFleetLocationsOutput>(
    {
      fleetId: s.optional(s.string()),
      fleetArn: s.optional(s.string()),
      locationStates: s.optional(s.array(s.lazy(() => locationStateSchema))),
      _keysMap: {
        fleetId: "FleetId",
        fleetArn: "FleetArn",
        locationStates: "LocationStates",
      },
    },
    { additionalProperties: s.json() },
  );
