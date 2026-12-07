import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gameliftstreamsLocationConfigurationSchema,
  type GameliftstreamsLocationConfiguration,
} from "./gameliftstreams-location-configuration.js";

export type StreamgroupsRequestUpdateStreamGroup = {
  /** A set of one or more locations and the streaming capacity for each location. */
  locationConfigurations?: GameliftstreamsLocationConfiguration[];
  /** A descriptive label for the stream group. */
  description?: string;
  /**
   * The unique identifier of the Amazon GameLift Streams application that you want to set as the
   * default application in a stream group. The application that you specify must be in READY
   * status. The default application is pre-cached on always-on compute resources, reducing stream
   * startup times. Other applications are automatically cached as needed. Note that this parameter
   * only sets the default application in a stream group. To associate a new application to an
   * existing stream group, you must use AssociateApplications. When you switch default applications
   * in a stream group, it can take up to a few
   */
  defaultApplicationIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamgroupsRequestUpdateStreamGroupSchema: Schema<StreamgroupsRequestUpdateStreamGroup> =
  s.object<StreamgroupsRequestUpdateStreamGroup>(
    {
      locationConfigurations: s.optional(s.array(s.lazy(() => gameliftstreamsLocationConfigurationSchema))),
      description: s.optional(s.string()),
      defaultApplicationIdentifier: s.optional(s.string()),
      _keysMap: {
        locationConfigurations: "LocationConfigurations",
        description: "Description",
        defaultApplicationIdentifier: "DefaultApplicationIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
