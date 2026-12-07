import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Prompts Amazon GameLift Servers to generate a shared credentials file for the IAM role that's
 * defined in InstanceRoleArn. The shared credentials file is stored on each fleet instance and
 * refreshed as needed. Use shared credentials for applications that are deployed along with the
 * game server executable, if the game server is integrated with server SDK version 5.x. For more
 * information about using shared credentials, see Communicate with other Amazon Web Services
 * resources from your fleets.
 */
export const InstanceRoleCredentialsProvider = {
  SharedCredentialFile: "SHARED_CREDENTIAL_FILE",
} as const;
export type InstanceRoleCredentialsProvider =
  | (typeof InstanceRoleCredentialsProvider)[keyof typeof InstanceRoleCredentialsProvider]
  | (string & {});

export const instanceRoleCredentialsProviderSchema: EnumSchema<InstanceRoleCredentialsProvider> =
  s.enumOf<InstanceRoleCredentialsProvider>(InstanceRoleCredentialsProvider);
