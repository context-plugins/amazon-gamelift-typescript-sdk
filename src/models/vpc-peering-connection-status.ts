import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcPeeringConnectionStatus = {
  /** Code indicating the status of a VPC peering connection. */
  code?: string;
  /** Additional messaging associated with the connection status. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcPeeringConnectionStatusSchema: Schema<VpcPeeringConnectionStatus> =
  s.object<VpcPeeringConnectionStatus>(
    {
      code: s.optional(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
