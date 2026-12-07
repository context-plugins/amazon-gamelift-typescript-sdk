import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { claimFilterOptionSchema, type ClaimFilterOption } from "./claim-filter-option.js";

export type ClaimGameServerInput = {
  /**
   * A unique identifier for the game server group where the game server is running. If you are not
   * specifying a game server to claim, this value identifies where you want Amazon GameLift Servers
   * FleetIQ to look for an available game server to claim.
   */
  gameServerGroupName: string;
  /**
   * A custom string that uniquely identifies the game server to claim. If this parameter is left
   * empty, Amazon GameLift Servers FleetIQ searches for an available game server in the specified
   * game server group.
   */
  gameServerId?: string;
  /**
   * A set of custom game server properties, formatted as a single string value. This data is passed
   * to a game client or service when it requests information on game servers.
   */
  gameServerData?: string;
  filterOption?: ClaimFilterOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const claimGameServerInputSchema: Schema<ClaimGameServerInput> = s.object<ClaimGameServerInput>(
  {
    gameServerGroupName: s.string(),
    gameServerId: s.optional(s.string()),
    gameServerData: s.optional(s.string()),
    filterOption: s.optional(s.lazy(() => claimFilterOptionSchema)),
    _keysMap: {
      gameServerGroupName: "GameServerGroupName",
      gameServerId: "GameServerId",
      gameServerData: "GameServerData",
      filterOption: "FilterOption",
    },
  },
  { additionalProperties: s.json() },
);
