import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationAttributesSchema, type LocationAttributes } from "./location-attributes.js";

export type DescribeFleetLocationAttributesOutput = {
  /** A unique identifier for the fleet that location attributes were requested for. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /** Location-specific information on the requested fleet's remote locations. */
  locationAttributes?: LocationAttributes[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetLocationAttributesOutputSchema: Schema<DescribeFleetLocationAttributesOutput> =
  s.object<DescribeFleetLocationAttributesOutput>(
    {
      fleetId: s.optional(s.string()),
      fleetArn: s.optional(s.string()),
      locationAttributes: s.optional(s.array(s.lazy(() => locationAttributesSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetId: "FleetId",
        fleetArn: "FleetArn",
        locationAttributes: "LocationAttributes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
