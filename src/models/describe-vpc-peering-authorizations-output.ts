import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcPeeringAuthorizationSchema, type VpcPeeringAuthorization } from "./vpc-peering-authorization.js";

export type DescribeVpcPeeringAuthorizationsOutput = {
  /**
   * A collection of objects that describe all valid VPC peering operations for the current Amazon
   * Web Services account.
   */
  vpcPeeringAuthorizations?: VpcPeeringAuthorization[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcPeeringAuthorizationsOutputSchema: Schema<DescribeVpcPeeringAuthorizationsOutput> =
  s.object<DescribeVpcPeeringAuthorizationsOutput>(
    {
      vpcPeeringAuthorizations: s.optional(s.array(s.lazy(() => vpcPeeringAuthorizationSchema))),
      _keysMap: {
        vpcPeeringAuthorizations: "VpcPeeringAuthorizations",
      },
    },
    { additionalProperties: s.json() },
  );
