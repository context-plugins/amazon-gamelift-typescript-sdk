import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Location = {
  /**
   * An Amazon S3 bucket identifier. The name of the S3 bucket. Amazon GameLift Servers doesn't
   * support uploading from Amazon S3 buckets with names that contain a dot (.).
   */
  bucket?: string;
  /** The name of the zip file that contains the build files or script files. */
  key?: string;
  /**
   * The Amazon Resource Name (ARN) for an IAM role that allows Amazon GameLift Servers to access
   * the S3 bucket.
   */
  roleArn?: string;
  /**
   * The version of the file, if object versioning is turned on for the bucket. Amazon GameLift
   * Servers uses this information when retrieving files from an S3 bucket that you own. Use this
   * parameter to specify a specific version of the file. If not set, the latest version of the file
   * is retrieved.
   */
  objectVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LocationSchema: Schema<S3Location> = s.object<S3Location>(
  {
    bucket: s.optional(s.string()),
    key: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    objectVersion: s.optional(s.string()),
    _keysMap: {
      bucket: "Bucket",
      key: "Key",
      roleArn: "RoleArn",
      objectVersion: "ObjectVersion",
    },
  },
  { additionalProperties: s.json() },
);
