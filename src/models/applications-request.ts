import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runtimeEnvironmentSchema, type RuntimeEnvironment } from "./runtime-environment.js";

export type ApplicationsRequest = {
  /** A human-readable label for the application. You can update this value later. */
  description: string;
  runtimeEnvironment: RuntimeEnvironment;
  /**
   * The relative path and file name of the executable file that Amazon GameLift Streams will
   * stream. Specify a path relative to the location set in ApplicationSourceUri. The file must be
   * contained within the application's root folder. For Windows applications, the file must be a
   * valid Windows executable or batch file with a filename ending in .exe, .cmd, or .bat. For Linux
   * applications, the file must be a valid Linux binary executable or a script that contains an
   * initial interpreter line starting with a shebang ('#!').
   */
  executablePath: string;
  /**
   * The location of the content that you want to stream. Enter an Amazon S3 URI to a bucket that
   * contains your game or other application. The location can have a multi-level prefix structure,
   * but it must include all the files needed to run the content. Amazon GameLift Streams copies
   * everything under the specified location. This value is immutable. To designate a different
   * content location, create a new application. The Amazon S3 bucket and the Amazon GameLift
   * Streams application must be in the same Amazon Web Services Region.
   */
  applicationSourceUri: string;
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
  /**
   * A list of labels to assign to the new application resource. Tags are developer-defined
   * key-value pairs. Tagging Amazon Web Services resources is useful for resource management,
   * access management and cost allocation. See Tagging Amazon Web Services Resources in the Amazon
   * Web Services General Reference. You can use TagResource to add tags, UntagResource to remove
   * tags, and ListTagsForResource to view tags on existing resources.
   */
  tags?: Record<string, string>;
  /**
   * A unique identifier that represents a client request. The request is idempotent, which ensures
   * that an API request completes only once. When users send a request, Amazon GameLift Streams
   * automatically populates this field.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsRequestSchema: Schema<ApplicationsRequest> = s.object<ApplicationsRequest>(
  {
    description: s.string(),
    runtimeEnvironment: runtimeEnvironmentSchema,
    executablePath: s.string(),
    applicationSourceUri: s.string(),
    applicationLogPaths: s.optional(s.array(s.string())),
    applicationLogOutputUri: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      runtimeEnvironment: "RuntimeEnvironment",
      executablePath: "ExecutablePath",
      applicationSourceUri: "ApplicationSourceUri",
      applicationLogPaths: "ApplicationLogPaths",
      applicationLogOutputUri: "ApplicationLogOutputUri",
      tags: "Tags",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
