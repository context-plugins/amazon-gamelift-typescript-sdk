import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterConfiguration = {
  /**
   * A list of locations to allow game session placement in, in the form of Amazon Web Services
   * Region codes such as us-west-2.
   */
  allowedLocations?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterConfigurationSchema: Schema<FilterConfiguration> = s.object<FilterConfiguration>(
  {
    allowedLocations: s.optional(s.array(s.string())),
    _keysMap: {
      allowedLocations: "AllowedLocations",
    },
  },
  { additionalProperties: s.json() },
);
