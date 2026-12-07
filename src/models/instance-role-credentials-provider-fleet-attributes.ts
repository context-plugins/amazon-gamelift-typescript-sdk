import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates that fleet instances maintain a shared credentials file for the IAM role defined in
 * InstanceRoleArn. Shared credentials allow applications that are deployed with the game server
 * executable to communicate with other Amazon Web Services resources. This property is used only
 * when the game server is integrated with the server SDK version 5.x. For more information about
 * using shared credentials, see Communicate with other Amazon Web Services resources from your
 * fleets. This attribute is used with fleets where ComputeType is EC2.
 */
export const InstanceRoleCredentialsProviderFleetAttributes = {
  SharedCredentialFile: "SHARED_CREDENTIAL_FILE",
} as const;
export type InstanceRoleCredentialsProviderFleetAttributes =
  | (typeof InstanceRoleCredentialsProviderFleetAttributes)[keyof typeof InstanceRoleCredentialsProviderFleetAttributes]
  | (string & {});

export const instanceRoleCredentialsProviderFleetAttributesSchema: EnumSchema<InstanceRoleCredentialsProviderFleetAttributes> =
  s.enumOf<InstanceRoleCredentialsProviderFleetAttributes>(InstanceRoleCredentialsProviderFleetAttributes);
