import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ec2InstanceTypeEc2InstanceLimitSchema,
  type Ec2InstanceTypeEc2InstanceLimit,
} from "./ec2-instance-type-ec2-instance-limit.js";

export type Ec2InstanceLimit = {
  /**
   * The name of an Amazon EC2 instance type. See Amazon Elastic Compute Cloud Instance Types for
   * detailed descriptions.
   */
  ec2InstanceType?: Ec2InstanceTypeEc2InstanceLimit;
  /**
   * The number of instances for the specified type and location that are currently being used by
   * the Amazon Web Services account.
   */
  currentInstances?: number;
  /** The number of instances that is allowed for the specified instance type and location. */
  instanceLimit?: number;
  /** An Amazon Web Services Region code, such as us-west-2. */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceLimitSchema: Schema<Ec2InstanceLimit> = s.object<Ec2InstanceLimit>(
  {
    ec2InstanceType: s.optional(s.lazy(() => ec2InstanceTypeEc2InstanceLimitSchema)),
    currentInstances: s.optional(s.int()),
    instanceLimit: s.optional(s.int()),
    location: s.optional(s.string()),
    _keysMap: {
      ec2InstanceType: "EC2InstanceType",
      currentInstances: "CurrentInstances",
      instanceLimit: "InstanceLimit",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
