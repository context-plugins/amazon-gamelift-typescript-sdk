import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priorityOrderSchema, type PriorityOrder } from "./priority-order.js";

export type PriorityConfiguration = {
  /**
   * A custom sequence to use when prioritizing where to place new game sessions. Each priority type
   * is listed once. LATENCY -- Amazon GameLift Servers prioritizes locations where the average
   * player latency is lowest. Player latency data is provided in each game session placement
   * request. COST -- Amazon GameLift Servers prioritizes queue destinations with the lowest current
   * hosting costs. Cost is evaluated based on the destination's location, instance type, and fleet
   * type (Spot or On-Demand). DESTINATION -- Amazon GameLift Servers prioritizes based on the list
   * order of destinations in the queue con
   */
  priorityOrder?: PriorityOrder[];
  /**
   * The prioritization order to use for fleet locations, when the PriorityOrder property includes
   * LOCATION. Locations can include Amazon Web Services Region codes (such as us-west-2), local
   * zones, and custom locations (for Anywhere fleets). Each location must be listed only once. For
   * details, see Amazon GameLift Servers service locations.
   */
  locationOrder?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priorityConfigurationSchema: Schema<PriorityConfiguration> = s.object<PriorityConfiguration>(
  {
    priorityOrder: s.optional(s.array(s.lazy(() => priorityOrderSchema))),
    locationOrder: s.optional(s.array(s.string())),
    _keysMap: {
      priorityOrder: "PriorityOrder",
      locationOrder: "LocationOrder",
    },
  },
  { additionalProperties: s.json() },
);
