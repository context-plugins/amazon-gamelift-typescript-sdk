import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationConfigurationSchema, type LocationConfiguration } from "./location-configuration.js";

export type CreateFleetLocationsInput = {
  /**
   * A unique identifier for the fleet to add locations to. You can use either the fleet ID or ARN
   * value.
   */
  fleetId: string;
  /**
   * A list of locations to deploy additional instances to and manage as part of the fleet. You can
   * add any Amazon GameLift Servers-supported Amazon Web Services Region as a remote location, in
   * the form of an Amazon Web Services Region code such as us-west-2.
   */
  locations: LocationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetLocationsInputSchema: Schema<CreateFleetLocationsInput> =
  s.object<CreateFleetLocationsInput>(
    {
      fleetId: s.string(),
      locations: s.array(s.lazy(() => locationConfigurationSchema)),
      _keysMap: {
        fleetId: "FleetId",
        locations: "Locations",
      },
    },
    { additionalProperties: s.json() },
  );
