import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameServerGroupSchema, type GameServerGroup } from "./game-server-group.js";

export type ListGameServerGroupsOutput = {
  /** The game server groups' game server groups. */
  gameServerGroups?: GameServerGroup[];
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGameServerGroupsOutputSchema: Schema<ListGameServerGroupsOutput> =
  s.object<ListGameServerGroupsOutput>(
    {
      gameServerGroups: s.optional(s.array(s.lazy(() => gameServerGroupSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        gameServerGroups: "GameServerGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
