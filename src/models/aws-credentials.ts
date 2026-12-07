import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsCredentials = {
  /** The access key ID that identifies the temporary security credentials. */
  accessKeyId?: string;
  /** The secret access key that can be used to sign requests. */
  secretAccessKey?: string;
  /** The token that users must pass to the service API to use the temporary credentials. */
  sessionToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsCredentialsSchema: Schema<AwsCredentials> = s.object<AwsCredentials>(
  {
    accessKeyId: s.optional(s.string()),
    secretAccessKey: s.optional(s.string()),
    sessionToken: s.optional(s.string()),
    _keysMap: {
      accessKeyId: "AccessKeyId",
      secretAccessKey: "SecretAccessKey",
      sessionToken: "SessionToken",
    },
  },
  { additionalProperties: s.json() },
);
