import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ec2InstanceTypeDescribeEc2InstanceLimitsInputSchema,
  type Ec2InstanceTypeDescribeEc2InstanceLimitsInput,
} from "./ec2-instance-type-describe-ec2-instance-limits-input.js";

export type DescribeEc2InstanceLimitsInput = {
  /**
   * Name of an Amazon EC2 instance type that is supported in Amazon GameLift Servers. A fleet
   * instance type determines the computing resources of each instance in the fleet, including CPU,
   * memory, storage, and networking capacity. Do not specify a value for this parameter to retrieve
   * limits for all instance types.
   */
  ec2InstanceType?: Ec2InstanceTypeDescribeEc2InstanceLimitsInput;
  /**
   * The name of a remote location to request instance limits for, in the form of an Amazon Web
   * Services Region code such as us-west-2.
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEc2InstanceLimitsInputSchema: Schema<DescribeEc2InstanceLimitsInput> =
  s.object<DescribeEc2InstanceLimitsInput>(
    {
      ec2InstanceType: s.optional(s.lazy(() => ec2InstanceTypeDescribeEc2InstanceLimitsInputSchema)),
      location: s.optional(s.string()),
      _keysMap: {
        ec2InstanceType: "EC2InstanceType",
        location: "Location",
      },
    },
    { additionalProperties: s.json() },
  );
