import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceCredentials = {
  /** A user name for logging in. */
  userName?: string;
  /**
   * Secret string. For Windows instances, the secret is a password for use with Windows Remote
   * Desktop. For Linux instances, it's a private key for use with SSH.
   */
  secret?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceCredentialsSchema: Schema<InstanceCredentials> = s.object<InstanceCredentials>(
  {
    userName: s.optional(s.string()),
    secret: s.optional(s.string()),
    _keysMap: {
      userName: "UserName",
      secret: "Secret",
    },
  },
  { additionalProperties: s.json() },
);
