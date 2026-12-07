import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFleetEventsInput = {
  /**
   * A unique identifier for the fleet to get event logs for. You can use either the fleet ID or ARN
   * value.
   */
  fleetId: string;
  /**
   * The earliest date to retrieve event logs for. If no start time is specified, this call returns
   * entries starting from when the fleet was created to the specified end time. Format is a number
   * expressed in Unix time as milliseconds (ex: "1469498468.057").
   */
  startTime?: Date;
  /**
   * The most recent date to retrieve event logs for. If no end time is specified, this call returns
   * entries from the specified start time up to the present. Format is a number expressed in Unix
   * time as milliseconds (ex: "1469498468.057").
   */
  endTime?: Date;
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages.
   */
  limit?: number;
  /**
   * A token that indicates the start of the next sequential page of results. Use the token that is
   * returned with a previous call to this operation. To start at the beginning of the result set,
   * do not specify a value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetEventsInputSchema: Schema<DescribeFleetEventsInput> =
  s.object<DescribeFleetEventsInput>(
    {
      fleetId: s.string(),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetId: "FleetId",
        startTime: "StartTime",
        endTime: "EndTime",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
