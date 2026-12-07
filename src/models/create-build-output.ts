import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsCredentialsSchema, type AwsCredentials } from "./aws-credentials.js";
import { buildSchema, type Build } from "./build.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type CreateBuildOutput = {
  build?: Build;
  uploadCredentials?: AwsCredentials;
  storageLocation?: S3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBuildOutputSchema: Schema<CreateBuildOutput> = s.object<CreateBuildOutput>(
  {
    build: s.optional(s.lazy(() => buildSchema)),
    uploadCredentials: s.optional(s.lazy(() => awsCredentialsSchema)),
    storageLocation: s.optional(s.lazy(() => s3LocationSchema)),
    _keysMap: {
      build: "Build",
      uploadCredentials: "UploadCredentials",
      storageLocation: "StorageLocation",
    },
  },
  { additionalProperties: s.json() },
);
