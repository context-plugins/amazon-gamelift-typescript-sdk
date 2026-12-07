import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFleetInput = {
  /**
   * A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.
   */
  fleetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetInputSchema: Schema<DeleteFleetInput> = s.object<DeleteFleetInput>(
  {
    fleetId: s.string(),
    _keysMap: {
      fleetId: "FleetId",
    },
  },
  { additionalProperties: s.json() },
);
