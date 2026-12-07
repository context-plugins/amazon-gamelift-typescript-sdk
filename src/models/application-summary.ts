import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runtimeEnvironmentSchema, type RuntimeEnvironment } from "./runtime-environment.js";
import {
  statusAmazonGameLiftApplicationsApiSchema,
  type StatusAmazonGameLiftApplicationsApi,
} from "./status-amazon-game-lift-applications-api.js";

export type ApplicationSummary = {
  /**
   * An Amazon Resource Name (ARN) that's assigned to an application resource and uniquely
   * identifies the application across all Amazon Web Services Regions. Format is
   * arn:aws:gameliftstreams:[AWS Region]:[AWS account]:application/[resource ID].
   */
  arn: string;
  /** An ID that uniquely identifies the application resource. Example ID: a-9ZY8X7Wv6. */
  id?: string;
  /** A human-readable label for the application. You can edit this value. */
  description?: string;
  /**
   * The current status of the application resource. Possible statuses include the following:
   * INITIALIZED: Amazon GameLift Streams has received the request and is initiating the work flow
   * to create an application. PROCESSING: The create application work flow is in process. Amazon
   * GameLift Streams is copying the content and caching for future deployment in a stream group.
   * READY: The application is ready to deploy in a stream group. ERROR: An error occurred when
   * setting up the application. For more information about the error, call GetApplication and refer
   * to StatusReason. DELETING: Amazon GameLift S
   */
  status?: StatusAmazonGameLiftApplicationsApi;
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
  runtimeEnvironment?: RuntimeEnvironment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSummarySchema: Schema<ApplicationSummary> = s.object<ApplicationSummary>(
  {
    arn: s.string(),
    id: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonGameLiftApplicationsApiSchema)),
    createdAt: s.optional(s.string()),
    lastUpdatedAt: s.optional(s.string()),
    runtimeEnvironment: s.optional(s.lazy(() => runtimeEnvironmentSchema)),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      description: "Description",
      status: "Status",
      createdAt: "CreatedAt",
      lastUpdatedAt: "LastUpdatedAt",
      runtimeEnvironment: "RuntimeEnvironment",
    },
  },
  { additionalProperties: s.json() },
);
