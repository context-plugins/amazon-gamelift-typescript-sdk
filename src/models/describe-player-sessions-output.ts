import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playerSessionSchema, type PlayerSession } from "./player-session.js";

export type DescribePlayerSessionsOutput = {
  /**
   * A collection of objects containing properties for each player session that matches the request.
   */
  playerSessions?: PlayerSession[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePlayerSessionsOutputSchema: Schema<DescribePlayerSessionsOutput> =
  s.object<DescribePlayerSessionsOutput>(
    {
      playerSessions: s.optional(s.array(s.lazy(() => playerSessionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        playerSessions: "PlayerSessions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
