import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestUploadCredentialsInput = {
  /**
   * A unique identifier for the build to get credentials for. You can use either the build ID or
   * ARN value.
   */
  buildId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestUploadCredentialsInputSchema: Schema<RequestUploadCredentialsInput> =
  s.object<RequestUploadCredentialsInput>(
    {
      buildId: s.string(),
      _keysMap: {
        buildId: "BuildId",
      },
    },
    { additionalProperties: s.json() },
  );
