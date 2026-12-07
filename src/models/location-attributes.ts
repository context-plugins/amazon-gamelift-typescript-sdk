import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationStateSchema, type LocationState } from "./location-state.js";
import { stoppedActionSchema, type StoppedAction } from "./stopped-action.js";
import { updateStatusSchema, type UpdateStatus } from "./update-status.js";

export type LocationAttributes = {
  locationState?: LocationState;
  /** A list of fleet actions that have been suspended in the fleet location. */
  stoppedActions?: StoppedAction[];
  /**
   * The status of fleet activity updates to the location. The status PENDING_UPDATE indicates that
   * StopFleetActions or StartFleetActions has been requested but the update has not yet been
   * completed for the location.
   */
  updateStatus?: UpdateStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationAttributesSchema: Schema<LocationAttributes> = s.object<LocationAttributes>(
  {
    locationState: s.optional(s.lazy(() => locationStateSchema)),
    stoppedActions: s.optional(s.array(s.lazy(() => stoppedActionSchema))),
    updateStatus: s.optional(s.lazy(() => updateStatusSchema)),
    _keysMap: {
      locationState: "LocationState",
      stoppedActions: "StoppedActions",
      updateStatus: "UpdateStatus",
    },
  },
  { additionalProperties: s.json() },
);
