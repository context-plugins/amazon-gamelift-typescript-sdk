import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsCredentialsSchema, type AwsCredentials } from "./aws-credentials.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type RequestUploadCredentialsOutput = {
  uploadCredentials?: AwsCredentials;
  storageLocation?: S3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestUploadCredentialsOutputSchema: Schema<RequestUploadCredentialsOutput> =
  s.object<RequestUploadCredentialsOutput>(
    {
      uploadCredentials: s.optional(s.lazy(() => awsCredentialsSchema)),
      storageLocation: s.optional(s.lazy(() => s3LocationSchema)),
      _keysMap: {
        uploadCredentials: "UploadCredentials",
        storageLocation: "StorageLocation",
      },
    },
    { additionalProperties: s.json() },
  );
