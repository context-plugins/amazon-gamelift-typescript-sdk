import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  placementFallbackStrategySchema,
  type PlacementFallbackStrategy,
} from "./placement-fallback-strategy.js";

export type PriorityConfigurationOverride = {
  /**
   * Instructions for how to proceed if placement fails in every location on the priority override
   * list. Valid strategies include: DEFAULT_AFTER_SINGLE_PASS -- After attempting to place a new
   * game session in every location on the priority override list, try to place a game session in
   * queue's other locations. This is the default behavior. NONE -- Limit placements to locations on
   * the priority override list only.
   */
  placementFallbackStrategy?: PlacementFallbackStrategy;
  /**
   * A prioritized list of hosting locations. The list can include Amazon Web Services Regions (such
   * as us-west-2), local zones, and custom locations (for Anywhere fleets). Each location must be
   * listed only once. For details, see Amazon GameLift Servers service locations.
   */
  locationOrder: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priorityConfigurationOverrideSchema: Schema<PriorityConfigurationOverride> =
  s.object<PriorityConfigurationOverride>(
    {
      placementFallbackStrategy: s.optional(s.lazy(() => placementFallbackStrategySchema)),
      locationOrder: s.array(s.string()),
      _keysMap: {
        placementFallbackStrategy: "PlacementFallbackStrategy",
        locationOrder: "LocationOrder",
      },
    },
    { additionalProperties: s.json() },
  );
