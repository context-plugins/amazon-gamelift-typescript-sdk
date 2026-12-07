import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeInstanceDefinitionSchema,
  type InstanceTypeInstanceDefinition,
} from "./instance-type-instance-definition.js";

export type InstanceDefinition = {
  /** An Amazon EC2 instance type designation. */
  instanceType: InstanceTypeInstanceDefinition;
  /**
   * Instance weighting that indicates how much this instance type contributes to the total capacity
   * of a game server group. Instance weights are used by Amazon GameLift Servers FleetIQ to
   * calculate the instance type's cost per unit hour and better identify the most cost-effective
   * options. For detailed information on weighting instance capacity, see Instance Weighting in the
   * Amazon Elastic Compute Cloud Auto Scaling User Guide. Default value is "1".
   */
  weightedCapacity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceDefinitionSchema: Schema<InstanceDefinition> = s.object<InstanceDefinition>(
  {
    instanceType: instanceTypeInstanceDefinitionSchema,
    weightedCapacity: s.optional(s.string()),
    _keysMap: {
      instanceType: "InstanceType",
      weightedCapacity: "WeightedCapacity",
    },
  },
  { additionalProperties: s.json() },
);
