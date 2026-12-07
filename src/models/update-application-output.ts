import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationStatusSchema, type ReplicationStatus } from "./replication-status.js";
import { runtimeEnvironmentSchema, type RuntimeEnvironment } from "./runtime-environment.js";
import {
  statusReasonAmazonGameLiftApplicationsApiSchema,
  type StatusReasonAmazonGameLiftApplicationsApi,
} from "./status-reason-amazon-game-lift-applications-api.js";
import { statusVariantLtvzngSchema, type StatusVariantLtvzng } from "./status-variant-ltvzng.js";

export type UpdateApplicationOutput = {
  /**
   * The Amazon Resource Name (ARN) that's assigned to an application resource and uniquely
   * identifies it across all Amazon Web Services Regions. Format is arn:aws:gameliftstreams:[AWS
   * Region]:[AWS account]:application/[resource ID].
   */
  arn: string;
  /** A human-readable label for the application. You can edit this value. */
  description?: string;
  runtimeEnvironment?: RuntimeEnvironment;
  /**
   * The relative path and file name of the executable file that launches the content for streaming.
   */
  executablePath?: string;
  /**
   * Locations of log files that your content generates during a stream session. Amazon GameLift
   * Streams uploads log files to the Amazon S3 bucket that you specify in ApplicationLogOutputUri
   * at the end of a stream session. To retrieve stored log files, call GetStreamSession and get the
   * LogFileLocationUri.
   */
  applicationLogPaths?: string[];
  /**
   * An Amazon S3 URI to a bucket where you would like Amazon GameLift Streams to save application
   * logs. Required if you specify one or more ApplicationLogPaths.
   */
  applicationLogOutputUri?: string;
  /** The original Amazon S3 location of uploaded stream content for the application. */
  applicationSourceUri?: string;
  /**
   * A unique ID value that is assigned to the resource when it's created. Format example:
   * a-9ZY8X7Wv6.
   */
  id?: string;
  /**
   * The current status of the application resource. Possible statuses include the following:
   * INITIALIZED: Amazon GameLift Streams has received the request and is initiating the work flow
   * to create an application. PROCESSING: The create application work flow is in process. Amazon
   * GameLift Streams is copying the content and caching for future deployment in a stream group.
   * READY: The application is ready to deploy in a stream group. ERROR: An error occurred when
   * setting up the application. See StatusReason for more information. DELETING: Amazon GameLift
   * Streams is in the process of deleting the appli
   */
  status?: StatusVariantLtvzng;
  /** A short description of the status reason when the application is in ERROR status. */
  statusReason?: StatusReasonAmazonGameLiftApplicationsApi;
  /** A set of replication statuses for each location. */
  replicationStatuses?: ReplicationStatus[];
  /**
   * A timestamp that indicates when this resource was created. Timestamps are expressed using in
   * ISO8601 format, such as: 2022-12-27T22:29:40+00:00 (UTC).
   */
  createdAt?: string;
  /**
   * A timestamp that indicates when this resource was last updated. Timestamps are expressed using
   * in ISO8601 format, such as: 2022-12-27T22:29:40+00:00 (UTC).
   */
  lastUpdatedAt?: string;
  /**
   * A set of stream groups that this application is associated with. You can use any of these
   * stream groups to stream your application. This value is a set of Amazon Resource Names (ARNs)
   * that uniquely identify stream group resources. Example ARN:
   * arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4.
   */
  associatedStreamGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApplicationOutputSchema: Schema<UpdateApplicationOutput> =
  s.object<UpdateApplicationOutput>(
    {
      arn: s.string(),
      description: s.optional(s.string()),
      runtimeEnvironment: s.optional(s.lazy(() => runtimeEnvironmentSchema)),
      executablePath: s.optional(s.string()),
      applicationLogPaths: s.optional(s.array(s.string())),
      applicationLogOutputUri: s.optional(s.string()),
      applicationSourceUri: s.optional(s.string()),
      id: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusVariantLtvzngSchema)),
      statusReason: s.optional(s.lazy(() => statusReasonAmazonGameLiftApplicationsApiSchema)),
      replicationStatuses: s.optional(s.array(s.lazy(() => replicationStatusSchema))),
      createdAt: s.optional(s.string()),
      lastUpdatedAt: s.optional(s.string()),
      associatedStreamGroups: s.optional(s.array(s.string())),
      _keysMap: {
        arn: "Arn",
        description: "Description",
        runtimeEnvironment: "RuntimeEnvironment",
        executablePath: "ExecutablePath",
        applicationLogPaths: "ApplicationLogPaths",
        applicationLogOutputUri: "ApplicationLogOutputUri",
        applicationSourceUri: "ApplicationSourceUri",
        id: "Id",
        status: "Status",
        statusReason: "StatusReason",
        replicationStatuses: "ReplicationStatuses",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        associatedStreamGroups: "AssociatedStreamGroups",
      },
    },
    { additionalProperties: s.json() },
  );
