import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type StopFleetActionsInput = {
  /**
   * A unique identifier for the fleet to stop actions on. You can use either the fleet ID or ARN
   * value.
   */
  fleetId: string;
  /** List of actions to suspend on the fleet. */
  actions: Action[];
  /**
   * The fleet location to stop fleet actions for. Specify a location in the form of an Amazon Web
   * Services Region code, such as us-west-2.
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopFleetActionsInputSchema: Schema<StopFleetActionsInput> = s.object<StopFleetActionsInput>(
  {
    fleetId: s.string(),
    actions: s.array(s.lazy(() => actionSchema)),
    location: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      actions: "Actions",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
