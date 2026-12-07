import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonGameLiftStreamsessionsApiSchema,
  type StatusAmazonGameLiftStreamsessionsApi,
} from "./status-amazon-game-lift-streamsessions-api.js";

export type ExportFilesMetadata = {
  /** The result of the ExportStreamSessionFiles operation. */
  status?: StatusAmazonGameLiftStreamsessionsApi;
  /** A short description of the reason the export is in FAILED status. */
  statusReason?: string;
  /**
   * The S3 bucket URI where Amazon GameLift Streams uploaded the set of compressed exported files
   * for a stream session. Amazon GameLift Streams generates a ZIP file name based on the stream
   * session metadata. Alternatively, you can provide a custom file name with a .zip file extension.
   * Example 1: If you provide an S3 URI called
   * s3://amzn-s3-demo-destination-bucket/MyGame_Session1.zip, then Amazon GameLift Streams will
   * save the files at that location. Example 2: If you provide an S3 URI called
   * s3://amzn-s3-demo-destination-bucket/MyGameSessions_ExportedFiles/, then Amazon GameLift
   * Streams will save
   */
  outputUri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportFilesMetadataSchema: Schema<ExportFilesMetadata> = s.object<ExportFilesMetadata>(
  {
    status: s.optional(s.lazy(() => statusAmazonGameLiftStreamsessionsApiSchema)),
    statusReason: s.optional(s.string()),
    outputUri: s.optional(s.string()),
    _keysMap: {
      status: "Status",
      statusReason: "StatusReason",
      outputUri: "OutputUri",
    },
  },
  { additionalProperties: s.json() },
);
