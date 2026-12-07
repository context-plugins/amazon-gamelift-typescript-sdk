import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameSessionSchema, type GameSession } from "./game-session.js";

export type SearchGameSessionsOutput = {
  /**
   * A collection of objects containing game session properties for each session that matches the
   * request.
   */
  gameSessions?: GameSession[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchGameSessionsOutputSchema: Schema<SearchGameSessionsOutput> =
  s.object<SearchGameSessionsOutput>(
    {
      gameSessions: s.optional(s.array(s.lazy(() => gameSessionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        gameSessions: "GameSessions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
