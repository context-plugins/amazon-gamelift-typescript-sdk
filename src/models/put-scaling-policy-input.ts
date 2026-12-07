import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonOperatorPutScalingPolicyInputSchema,
  type ComparisonOperatorPutScalingPolicyInput,
} from "./comparison-operator-put-scaling-policy-input.js";
import { metricNameSchema, type MetricName } from "./metric-name.js";
import { policyTypeSchema, type PolicyType } from "./policy-type.js";
import {
  scalingAdjustmentTypePutScalingPolicyInputSchema,
  type ScalingAdjustmentTypePutScalingPolicyInput,
} from "./scaling-adjustment-type-put-scaling-policy-input.js";
import { targetConfigurationSchema, type TargetConfiguration } from "./target-configuration.js";

export type PutScalingPolicyInput = {
  /**
   * A descriptive label that is associated with a fleet's scaling policy. Policy names do not need
   * to be unique. A fleet can have only one scaling policy with the same name.
   */
  name: string;
  /**
   * A unique identifier for the fleet to apply this policy to. You can use either the fleet ID or
   * ARN value. The fleet cannot be in any of the following statuses: ERROR or DELETING.
   */
  fleetId: string;
  /** Amount of adjustment to make, based on the scaling adjustment type. */
  scalingAdjustment?: number;
  /**
   * The type of adjustment to make to a fleet's instance count: ChangeInCapacity -- add (or
   * subtract) the scaling adjustment value from the current instance count. Positive values scale
   * up while negative values scale down. ExactCapacity -- set the instance count to the scaling
   * adjustment value. PercentChangeInCapacity -- increase or reduce the current instance count by
   * the scaling adjustment, read as a percentage. Positive values scale up while negative values
   * scale down; for example, a value of "-10" scales the fleet down by 10%.
   */
  scalingAdjustmentType?: ScalingAdjustmentTypePutScalingPolicyInput;
  /** Metric value used to trigger a scaling event. */
  threshold?: number;
  /** Comparison operator to use when measuring the metric against the threshold value. */
  comparisonOperator?: ComparisonOperatorPutScalingPolicyInput;
  /**
   * Length of time (in minutes) the metric must be at or beyond the threshold before a scaling
   * event is triggered.
   */
  evaluationPeriods?: number;
  /**
   * Name of the Amazon GameLift Servers-defined metric that is used to trigger a scaling
   * adjustment. For detailed descriptions of fleet metrics, see Monitor Amazon GameLift Servers
   * with Amazon CloudWatch. ActivatingGameSessions -- Game sessions in the process of being
   * created. ActiveGameSessions -- Game sessions that are currently running. ActiveInstances --
   * Fleet instances that are currently running at least one game session. AvailableGameSessions --
   * Additional game sessions that a fleet could host simultaneously, given current capacity.
   * AvailablePlayerSessions -- Empty player slots in currently
   */
  metricName: MetricName;
  /**
   * The type of scaling policy to create. For a target-based policy, set the parameter MetricName
   * to 'PercentAvailableGameSessions' and specify a TargetConfiguration. For a rule-based policy
   * set the following parameters: MetricName, ComparisonOperator, Threshold, EvaluationPeriods,
   * ScalingAdjustmentType, and ScalingAdjustment.
   */
  policyType?: PolicyType;
  targetConfiguration?: TargetConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putScalingPolicyInputSchema: Schema<PutScalingPolicyInput> = s.object<PutScalingPolicyInput>(
  {
    name: s.string(),
    fleetId: s.string(),
    scalingAdjustment: s.optional(s.int()),
    scalingAdjustmentType: s.optional(s.lazy(() => scalingAdjustmentTypePutScalingPolicyInputSchema)),
    threshold: s.optional(s.float64()),
    comparisonOperator: s.optional(s.lazy(() => comparisonOperatorPutScalingPolicyInputSchema)),
    evaluationPeriods: s.optional(s.int()),
    metricName: metricNameSchema,
    policyType: s.optional(s.lazy(() => policyTypeSchema)),
    targetConfiguration: s.optional(s.lazy(() => targetConfigurationSchema)),
    _keysMap: {
      name: "Name",
      fleetId: "FleetId",
      scalingAdjustment: "ScalingAdjustment",
      scalingAdjustmentType: "ScalingAdjustmentType",
      threshold: "Threshold",
      comparisonOperator: "ComparisonOperator",
      evaluationPeriods: "EvaluationPeriods",
      metricName: "MetricName",
      policyType: "PolicyType",
      targetConfiguration: "TargetConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
