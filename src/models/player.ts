import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type Player = {
  /** A unique identifier for a player */
  playerId?: string;
  /**
   * A collection of key:value pairs containing player information for use in matchmaking. Player
   * attribute keys must match the playerAttributes used in a matchmaking rule set. Example:
   * "PlayerAttributes": {"skill": {"N": "23"}, "gameMode": {"S": "deathmatch"}}. You can provide up
   * to 10 PlayerAttributes.
   */
  playerAttributes?: Record<string, AttributeValue>;
  /**
   * Name of the team that the player is assigned to in a match. Team names are defined in a
   * matchmaking rule set.
   */
  team?: string;
  /**
   * A set of values, expressed in milliseconds, that indicates the amount of latency that a player
   * experiences when connected to a fleet location (Amazon Web Services Regions or custom locations
   * for Amazon GameLift Servers Anywhere fleets). If this property is present, FlexMatch considers
   * placing the match only in Regions for which latency is reported. If a matchmaker has a rule
   * that evaluates player latency, players must report latency in order to be matched. If no
   * latency is reported in this scenario, FlexMatch assumes that no Regions are available to the
   * player and the ticket is not matchable.
   */
  latencyInMs?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const playerSchema: Schema<Player> = s.object<Player>(
  {
    playerId: s.optional(s.string()),
    playerAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    team: s.optional(s.string()),
    latencyInMs: s.optional(s.record(s.string(), s.int())),
    _keysMap: {
      playerId: "PlayerId",
      playerAttributes: "PlayerAttributes",
      team: "Team",
      latencyInMs: "LatencyInMs",
    },
  },
  { additionalProperties: s.json() },
);
