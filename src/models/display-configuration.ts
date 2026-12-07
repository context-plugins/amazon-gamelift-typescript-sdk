import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resolutionSchema, type Resolution } from "./resolution.js";

export type DisplayConfiguration = {
  resolution?: Resolution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const displayConfigurationSchema: Schema<DisplayConfiguration> = s.object<DisplayConfiguration>(
  {
    resolution: s.optional(s.lazy(() => resolutionSchema)),
    _keysMap: {
      resolution: "Resolution",
    },
  },
  { additionalProperties: s.json() },
);
