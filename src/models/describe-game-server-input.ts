import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGameServerInput = {
  /** A unique identifier for the game server group where the game server is running. */
  gameServerGroupName: string;
  /** A custom string that uniquely identifies the game server information to be retrieved. */
  gameServerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGameServerInputSchema: Schema<DescribeGameServerInput> =
  s.object<DescribeGameServerInput>(
    {
      gameServerGroupName: s.string(),
      gameServerId: s.string(),
      _keysMap: {
        gameServerGroupName: "GameServerGroupName",
        gameServerId: "GameServerId",
      },
    },
    { additionalProperties: s.json() },
  );
