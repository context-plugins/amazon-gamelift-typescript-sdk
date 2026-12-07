import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFleetLocationsInput = {
  /**
   * A unique identifier for the fleet to delete locations for. You can use either the fleet ID or
   * ARN value.
   */
  fleetId: string;
  /**
   * The list of fleet locations to delete. Specify locations in the form of an Amazon Web Services
   * Region code, such as us-west-2.
   */
  locations: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetLocationsInputSchema: Schema<DeleteFleetLocationsInput> =
  s.object<DeleteFleetLocationsInput>(
    {
      fleetId: s.string(),
      locations: s.array(s.string()),
      _keysMap: {
        fleetId: "FleetId",
        locations: "Locations",
      },
    },
    { additionalProperties: s.json() },
  );
