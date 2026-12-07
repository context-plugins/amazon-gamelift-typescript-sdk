import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetAttributesSchema, type FleetAttributes } from "./fleet-attributes.js";
import { locationStateSchema, type LocationState } from "./location-state.js";

export type CreateFleetOutput = {
  fleetAttributes?: FleetAttributes;
  /**
   * The fleet's locations and life-cycle status of each location. For new fleets, the status of all
   * locations is set to NEW. During fleet creation, Amazon GameLift Servers updates each location
   * status as instances are deployed there and prepared for game hosting. This list includes an
   * entry for the fleet's home Region. For fleets with no remote locations, only one entry,
   * representing the home Region, is returned.
   */
  locationStates?: LocationState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetOutputSchema: Schema<CreateFleetOutput> = s.object<CreateFleetOutput>(
  {
    fleetAttributes: s.optional(s.lazy(() => fleetAttributesSchema)),
    locationStates: s.optional(s.array(s.lazy(() => locationStateSchema))),
    _keysMap: {
      fleetAttributes: "FleetAttributes",
      locationStates: "LocationStates",
    },
  },
  { additionalProperties: s.json() },
);
