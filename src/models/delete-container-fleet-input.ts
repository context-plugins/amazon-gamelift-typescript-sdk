import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteContainerFleetInput = {
  /**
   * A unique identifier for the container fleet to delete. You can use either the fleet ID or ARN
   * value.
   */
  fleetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteContainerFleetInputSchema: Schema<DeleteContainerFleetInput> =
  s.object<DeleteContainerFleetInput>(
    {
      fleetId: s.string(),
      _keysMap: {
        fleetId: "FleetId",
      },
    },
    { additionalProperties: s.json() },
  );
