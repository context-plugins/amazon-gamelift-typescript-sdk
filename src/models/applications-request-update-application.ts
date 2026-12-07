import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationsRequestUpdateApplication = {
  /** A human-readable label for the application. */
  description?: string;
  /**
   * Locations of log files that your content generates during a stream session. Enter path values
   * that are relative to the ApplicationSourceUri location, or relative to the user's home
   * directory when using a supported path variable. You can specify up to 10 log paths. Each
   * individual log file cannot exceed 50 MB in size. Each path can be a directory or an exact file
   * path. When you specify a directory, Amazon GameLift Streams collects only files with the
   * following extensions: .txt, .log, and .utrace. To collect files with other extensions, specify
   * the exact file path. The copy operation is not perf
   */
  applicationLogPaths?: string[];
  /**
   * An Amazon S3 URI to a bucket where you would like Amazon GameLift Streams to save application
   * logs. Required if you specify one or more ApplicationLogPaths. The log bucket must have
   * permissions that give Amazon GameLift Streams access to write the log files. For more
   * information, see Application log bucket permission policy in the Amazon GameLift Streams
   * Developer Guide.
   */
  applicationLogOutputUri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsRequestUpdateApplicationSchema: Schema<ApplicationsRequestUpdateApplication> =
  s.object<ApplicationsRequestUpdateApplication>(
    {
      description: s.optional(s.string()),
      applicationLogPaths: s.optional(s.array(s.string())),
      applicationLogOutputUri: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        applicationLogPaths: "ApplicationLogPaths",
        applicationLogOutputUri: "ApplicationLogOutputUri",
      },
    },
    { additionalProperties: s.json() },
  );
