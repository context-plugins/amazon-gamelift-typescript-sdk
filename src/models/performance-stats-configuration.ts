import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PerformanceStatsConfiguration = {
  /**
   * Performance stats for the session are streamed to the client when set to true. Defaults to
   * false.
   */
  sharedWithClient?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const performanceStatsConfigurationSchema: Schema<PerformanceStatsConfiguration> =
  s.object<PerformanceStatsConfiguration>(
    {
      sharedWithClient: s.optional(s.boolean()),
      _keysMap: {
        sharedWithClient: "SharedWithClient",
      },
    },
    { additionalProperties: s.json() },
  );
