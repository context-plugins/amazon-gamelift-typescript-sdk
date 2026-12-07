import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gameliftstreamsLocationConfigurationSchema,
  type GameliftstreamsLocationConfiguration,
} from "./gameliftstreams-location-configuration.js";

export type StreamgroupsLocationsRequest = {
  /** A set of one or more locations and the streaming capacity for each location. */
  locationConfigurations: GameliftstreamsLocationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamgroupsLocationsRequestSchema: Schema<StreamgroupsLocationsRequest> =
  s.object<StreamgroupsLocationsRequest>(
    {
      locationConfigurations: s.array(s.lazy(() => gameliftstreamsLocationConfigurationSchema)),
      _keysMap: {
        locationConfigurations: "LocationConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
