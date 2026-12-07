import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameSessionQueueSchema, type GameSessionQueue } from "./game-session-queue.js";

export type DescribeGameSessionQueuesOutput = {
  /** A collection of objects that describe the requested game session queues. */
  gameSessionQueues?: GameSessionQueue[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGameSessionQueuesOutputSchema: Schema<DescribeGameSessionQueuesOutput> =
  s.object<DescribeGameSessionQueuesOutput>(
    {
      gameSessionQueues: s.optional(s.array(s.lazy(() => gameSessionQueueSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        gameSessionQueues: "GameSessionQueues",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
