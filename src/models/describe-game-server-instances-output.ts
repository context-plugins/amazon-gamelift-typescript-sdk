import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameServerInstanceSchema, type GameServerInstance } from "./game-server-instance.js";

export type DescribeGameServerInstancesOutput = {
  /** The collection of requested game server instances. */
  gameServerInstances?: GameServerInstance[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGameServerInstancesOutputSchema: Schema<DescribeGameServerInstancesOutput> =
  s.object<DescribeGameServerInstancesOutput>(
    {
      gameServerInstances: s.optional(s.array(s.lazy(() => gameServerInstanceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        gameServerInstances: "GameServerInstances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
