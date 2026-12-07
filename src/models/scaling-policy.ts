import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonOperatorSchema, type ComparisonOperator } from "./comparison-operator.js";
import { metricNameSchema, type MetricName } from "./metric-name.js";
import { policyTypeSchema, type PolicyType } from "./policy-type.js";
import { scalingAdjustmentTypeSchema, type ScalingAdjustmentType } from "./scaling-adjustment-type.js";
import { statusScalingPolicySchema, type StatusScalingPolicy } from "./status-scaling-policy.js";
import { targetConfigurationSchema, type TargetConfiguration } from "./target-configuration.js";
import {
  updateStatusScalingPolicySchema,
  type UpdateStatusScalingPolicy,
} from "./update-status-scaling-policy.js";

export type ScalingPolicy = {
  /** A unique identifier for the fleet that is associated with this scaling policy. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /**
   * A descriptive label that is associated with a fleet's scaling policy. Policy names do not need
   * to be unique.
   */
  name?: string;
  /**
   * Current status of the scaling policy. The scaling policy can be in force only when in an ACTIVE
   * status. Scaling policies can be suspended for individual fleets. If the policy is suspended for
   * a fleet, the policy status does not change. ACTIVE -- The scaling policy can be used for
   * auto-scaling a fleet. UPDATE_REQUESTED -- A request to update the scaling policy has been
   * received. UPDATING -- A change is being made to the scaling policy. DELETE_REQUESTED -- A
   * request to delete the scaling policy has been received. DELETING -- The scaling policy is being
   * deleted. DELETED -- The scaling policy has
   */
  status?: StatusScalingPolicy;
  /** Amount of adjustment to make, based on the scaling adjustment type. */
  scalingAdjustment?: number;
  /**
   * The type of adjustment to make to a fleet's instance count. ChangeInCapacity -- add (or
   * subtract) the scaling adjustment value from the current instance count. Positive values scale
   * up while negative values scale down. ExactCapacity -- set the instance count to the scaling
   * adjustment value. PercentChangeInCapacity -- increase or reduce the current instance count by
   * the scaling adjustment, read as a percentage. Positive values scale up while negative values
   * scale down.
   */
  scalingAdjustmentType?: ScalingAdjustmentType;
  /** Comparison operator to use when measuring a metric against the threshold value. */
  comparisonOperator?: ComparisonOperator;
  /** Metric value used to trigger a scaling event. */
  threshold?: number;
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
  metricName?: MetricName;
  /**
   * The type of scaling policy to create. For a target-based policy, set the parameter MetricName
   * to 'PercentAvailableGameSessions' and specify a TargetConfiguration. For a rule-based policy
   * set the following parameters: MetricName, ComparisonOperator, Threshold, EvaluationPeriods,
   * ScalingAdjustmentType, and ScalingAdjustment.
   */
  policyType?: PolicyType;
  targetConfiguration?: TargetConfiguration;
  /**
   * The current status of the fleet's scaling policies in a requested fleet location. The status
   * PENDING_UPDATE indicates that an update was requested for the fleet but has not yet been
   * completed for the location.
   */
  updateStatus?: UpdateStatusScalingPolicy;
  /** The fleet location. */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingPolicySchema: Schema<ScalingPolicy> = s.object<ScalingPolicy>(
  {
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusScalingPolicySchema)),
    scalingAdjustment: s.optional(s.int()),
    scalingAdjustmentType: s.optional(s.lazy(() => scalingAdjustmentTypeSchema)),
    comparisonOperator: s.optional(s.lazy(() => comparisonOperatorSchema)),
    threshold: s.optional(s.float64()),
    evaluationPeriods: s.optional(s.int()),
    metricName: s.optional(s.lazy(() => metricNameSchema)),
    policyType: s.optional(s.lazy(() => policyTypeSchema)),
    targetConfiguration: s.optional(s.lazy(() => targetConfigurationSchema)),
    updateStatus: s.optional(s.lazy(() => updateStatusScalingPolicySchema)),
    location: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      name: "Name",
      status: "Status",
      scalingAdjustment: "ScalingAdjustment",
      scalingAdjustmentType: "ScalingAdjustmentType",
      comparisonOperator: "ComparisonOperator",
      threshold: "Threshold",
      evaluationPeriods: "EvaluationPeriods",
      metricName: "MetricName",
      policyType: "PolicyType",
      targetConfiguration: "TargetConfiguration",
      updateStatus: "UpdateStatus",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
