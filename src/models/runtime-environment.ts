import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonGameLiftApplicationsApiSchema,
  type TypeAmazonGameLiftApplicationsApi,
} from "./type-amazon-game-lift-applications-api.js";

export type RuntimeEnvironment = {
  /**
   * The operating system and other drivers. For Proton, this also includes the Proton compatibility
   * layer.
   */
  type: TypeAmazonGameLiftApplicationsApi;
  /** Versioned container environment for the application operating system. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeEnvironmentSchema: Schema<RuntimeEnvironment> = s.object<RuntimeEnvironment>(
  {
    type: typeAmazonGameLiftApplicationsApiSchema,
    version: s.string(),
    _keysMap: {
      type: "Type",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
