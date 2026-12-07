import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGameServerInstancesInput = {
  /** A unique identifier for the game server group. Use either the name or ARN value. */
  gameServerGroupName: string;
  /**
   * The Amazon EC2 instance IDs that you want to retrieve status on. Amazon EC2 instance IDs use a
   * 17-character format, for example: i-1234567890abcdef0. To retrieve all instances in the game
   * server group, leave this parameter empty.
   */
  instanceIds?: string[];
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

export const describeGameServerInstancesInputSchema: Schema<DescribeGameServerInstancesInput> =
  s.object<DescribeGameServerInstancesInput>(
    {
      gameServerGroupName: s.string(),
      instanceIds: s.optional(s.array(s.string())),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        gameServerGroupName: "GameServerGroupName",
        instanceIds: "InstanceIds",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
