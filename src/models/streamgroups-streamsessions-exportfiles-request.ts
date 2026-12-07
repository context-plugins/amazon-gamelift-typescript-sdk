import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamgroupsStreamsessionsExportfilesRequest = {
  /**
   * The S3 bucket URI where Amazon GameLift Streams uploads the set of compressed exported files
   * for this stream session. Amazon GameLift Streams generates a ZIP file name based on the stream
   * session metadata. Alternatively, you can provide a custom file name with a .zip file extension.
   * Example 1: If you provide an S3 URI called
   * s3://amzn-s3-demo-destination-bucket/MyGame_Session1.zip, then Amazon GameLift Streams will
   * save the files at that location. Example 2: If you provide an S3 URI called
   * s3://amzn-s3-demo-destination-bucket/MyGameSessions_ExportedFiles/, then Amazon GameLift
   * Streams will sav
   */
  outputUri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamgroupsStreamsessionsExportfilesRequestSchema: Schema<StreamgroupsStreamsessionsExportfilesRequest> =
  s.object<StreamgroupsStreamsessionsExportfilesRequest>(
    {
      outputUri: s.string(),
      _keysMap: {
        outputUri: "OutputUri",
      },
    },
    { additionalProperties: s.json() },
  );
