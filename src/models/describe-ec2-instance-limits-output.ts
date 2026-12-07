import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2InstanceLimitSchema, type Ec2InstanceLimit } from "./ec2-instance-limit.js";

export type DescribeEc2InstanceLimitsOutput = {
  /** The maximum number of instances for the specified instance type. */
  ec2InstanceLimits?: Ec2InstanceLimit[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEc2InstanceLimitsOutputSchema: Schema<DescribeEc2InstanceLimitsOutput> =
  s.object<DescribeEc2InstanceLimitsOutput>(
    {
      ec2InstanceLimits: s.optional(s.array(s.lazy(() => ec2InstanceLimitSchema))),
      _keysMap: {
        ec2InstanceLimits: "EC2InstanceLimits",
      },
    },
    { additionalProperties: s.json() },
  );
