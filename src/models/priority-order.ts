import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PriorityOrder = {
  Latency: "LATENCY",
  Cost: "COST",
  Destination: "DESTINATION",
  Location: "LOCATION",
} as const;
export type PriorityOrder = (typeof PriorityOrder)[keyof typeof PriorityOrder] | (string & {});

export const priorityOrderSchema: EnumSchema<PriorityOrder> = s.enumOf<PriorityOrder>(PriorityOrder);
