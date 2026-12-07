import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGameServerGroupInput = {
  /** A unique identifier for the game server group. Use either the name or ARN value. */
  gameServerGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGameServerGroupInputSchema: Schema<DescribeGameServerGroupInput> =
  s.object<DescribeGameServerGroupInput>(
    {
      gameServerGroupName: s.string(),
      _keysMap: {
        gameServerGroupName: "GameServerGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
