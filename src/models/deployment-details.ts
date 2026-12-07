import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeploymentDetails = {
  /** A unique identifier for a fleet deployment. */
  latestDeploymentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentDetailsSchema: Schema<DeploymentDetails> = s.object<DeploymentDetails>(
  {
    latestDeploymentId: s.optional(s.string()),
    _keysMap: {
      latestDeploymentId: "LatestDeploymentId",
    },
  },
  { additionalProperties: s.json() },
);
