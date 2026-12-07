import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buildSchema, type Build } from "./build.js";

export type UpdateBuildOutput = {
  build?: Build;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBuildOutputSchema: Schema<UpdateBuildOutput> = s.object<UpdateBuildOutput>(
  {
    build: s.optional(s.lazy(() => buildSchema)),
    _keysMap: {
      build: "Build",
    },
  },
  { additionalProperties: s.json() },
);
