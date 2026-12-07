import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusExportFilesMetadataSchema,
  type StatusExportFilesMetadata,
} from "./status-export-files-metadata.js";

export type ExportFilesMetadataAmazonGameLiftStreamurlsApi = {
  /** The result of the ExportStreamSessionFiles operation. */
  status?: StatusExportFilesMetadata;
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

export const exportFilesMetadataAmazonGameLiftStreamurlsApiSchema: Schema<ExportFilesMetadataAmazonGameLiftStreamurlsApi> =
  s.object<ExportFilesMetadataAmazonGameLiftStreamurlsApi>(
    {
      status: s.optional(s.lazy(() => statusExportFilesMetadataSchema)),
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
