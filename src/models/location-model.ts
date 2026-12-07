import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pingBeaconSchema, type PingBeacon } from "./ping-beacon.js";

export type LocationModel = {
  /** The location's name. */
  locationName?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a custom location resource and uniquely
   * identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::location/location-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  locationArn?: string;
  pingBeacon?: PingBeacon;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationModelSchema: Schema<LocationModel> = s.object<LocationModel>(
  {
    locationName: s.optional(s.string()),
    locationArn: s.optional(s.string()),
    pingBeacon: s.optional(s.lazy(() => pingBeaconSchema)),
    _keysMap: {
      locationName: "LocationName",
      locationArn: "LocationArn",
      pingBeacon: "PingBeacon",
    },
  },
  { additionalProperties: s.json() },
);
