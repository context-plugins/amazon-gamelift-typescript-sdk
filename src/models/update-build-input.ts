import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateBuildInput = {
  /** A unique identifier for the build to update. You can use either the build ID or ARN value. */
  buildId: string;
  /** A descriptive label that is associated with a build. Build names do not need to be unique. */
  name?: string;
  /**
   * Version information that is associated with a build or script. Version strings do not need to
   * be unique.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBuildInputSchema: Schema<UpdateBuildInput> = s.object<UpdateBuildInput>(
  {
    buildId: s.string(),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    _keysMap: {
      buildId: "BuildId",
      name: "Name",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
