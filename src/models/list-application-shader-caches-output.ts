import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shaderCacheSummarySchema, type ShaderCacheSummary } from "./shader-cache-summary.js";

export type ListApplicationShaderCachesOutput = {
  /**
   * A collection of shader cache metadata for the specified Amazon GameLift Streams application.
   * Each item includes the shader cache status, associated stream groups, and storage size.
   */
  items?: ShaderCacheSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationShaderCachesOutputSchema: Schema<ListApplicationShaderCachesOutput> =
  s.object<ListApplicationShaderCachesOutput>(
    {
      items: s.optional(s.array(s.lazy(() => shaderCacheSummarySchema))),
      _keysMap: {
        items: "Items",
      },
    },
    { additionalProperties: s.json() },
  );
