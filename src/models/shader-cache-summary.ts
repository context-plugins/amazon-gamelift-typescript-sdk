import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusShaderCacheSummarySchema,
  type StatusShaderCacheSummary,
} from "./status-shader-cache-summary.js";

export type ShaderCacheSummary = {
  /**
   * A unique identifier for the shader cache, formatted as a 32-character hexadecimal string.
   * Format is 1271e693c50b940e228582f1ccdd4e27.
   */
  identifier: string;
  /**
   * An Amazon Resource Name (ARN) that uniquely identifies the application resource. Example ARN:
   * arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6.
   */
  applicationArn: string;
  /**
   * The current status of the shader cache. Possible statuses include the following: INITIALIZED:
   * Amazon GameLift Streams received the request and is preparing the shader cache. PROCESSING:
   * Amazon GameLift Streams is replicating the shader cache to the streaming locations in the
   * associated stream groups. READY: The shader cache is replicated and available for use in stream
   * sessions. DELETING: Amazon GameLift Streams is deleting the shader cache. ERROR: An error
   * occurred during shader cache processing. Create a new shader cache to try again.
   */
  status?: StatusShaderCacheSummary;
  /**
   * A timestamp that indicates when this resource was last updated. Timestamps are expressed using
   * in ISO8601 format, such as: 2022-12-27T22:29:40+00:00 (UTC).
   */
  lastUpdatedAt?: string;
  /** The total storage used by all compiled shader files in this shader cache, in bytes. */
  storageBytes?: number;
  /**
   * The stream groups compatible with this shader cache. Compatibility is based on GPU type and GPU
   * driver version. For more information on shader cache compatibility, see Shader caches in the
   * Amazon GameLift Streams Developer Guide. This value is a set of Amazon Resource Names (ARNs)
   * that uniquely identify stream group resources. Example ARN:
   * arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4.
   */
  associatedStreamGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shaderCacheSummarySchema: Schema<ShaderCacheSummary> = s.object<ShaderCacheSummary>(
  {
    identifier: s.string(),
    applicationArn: s.string(),
    status: s.optional(s.lazy(() => statusShaderCacheSummarySchema)),
    lastUpdatedAt: s.optional(s.string()),
    storageBytes: s.optional(s.int()),
    associatedStreamGroups: s.optional(s.array(s.string())),
    _keysMap: {
      identifier: "Identifier",
      applicationArn: "ApplicationArn",
      status: "Status",
      lastUpdatedAt: "LastUpdatedAt",
      storageBytes: "StorageBytes",
      associatedStreamGroups: "AssociatedStreamGroups",
    },
  },
  { additionalProperties: s.json() },
);
