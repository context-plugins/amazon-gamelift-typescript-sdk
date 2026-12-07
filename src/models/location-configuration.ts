import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LocationConfiguration = {
  /**
   * An Amazon Web Services Region code, such as us-west-2. For a list of supported Regions and
   * Local Zones, see Amazon GameLift Servers service locations for managed hosting.
   */
  location: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationConfigurationSchema: Schema<LocationConfiguration> = s.object<LocationConfiguration>(
  {
    location: s.string(),
    _keysMap: {
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
