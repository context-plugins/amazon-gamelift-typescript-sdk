import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameServerSchema, type GameServer } from "./game-server.js";

export type ListGameServersOutput = {
  /** A collection of game server objects that match the request. */
  gameServers?: GameServer[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGameServersOutputSchema: Schema<ListGameServersOutput> = s.object<ListGameServersOutput>(
  {
    gameServers: s.optional(s.array(s.lazy(() => gameServerSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      gameServers: "GameServers",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
