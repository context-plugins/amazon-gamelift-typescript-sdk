import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationStateSchema, type LocationState } from "./location-state.js";

export type DeleteFleetLocationsOutput = {
  /** A unique identifier for the fleet that location attributes are being deleted for. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /** The remote locations that are being deleted, with each location status set to DELETING. */
  locationStates?: LocationState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetLocationsOutputSchema: Schema<DeleteFleetLocationsOutput> =
  s.object<DeleteFleetLocationsOutput>(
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
