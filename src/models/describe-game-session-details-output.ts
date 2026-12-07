import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameSessionDetailSchema, type GameSessionDetail } from "./game-session-detail.js";

export type DescribeGameSessionDetailsOutput = {
  /** A collection of properties for each game session that matches the request. */
  gameSessionDetails?: GameSessionDetail[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGameSessionDetailsOutputSchema: Schema<DescribeGameSessionDetailsOutput> =
  s.object<DescribeGameSessionDetailsOutput>(
    {
      gameSessionDetails: s.optional(s.array(s.lazy(() => gameSessionDetailSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        gameSessionDetails: "GameSessionDetails",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
