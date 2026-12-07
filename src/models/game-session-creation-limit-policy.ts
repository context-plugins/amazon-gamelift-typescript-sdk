import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GameSessionCreationLimitPolicy = {
  /**
   * A policy that puts limits on the number of game sessions that a player can create within a
   * specified span of time. With this policy, you can control players' ability to consume available
   * resources. The policy evaluates when a player tries to create a new game session. On receiving
   * a CreateGameSession request, Amazon GameLift Servers checks that the player (identified by
   * CreatorId) has created fewer than the game session limit in the specified time period.
   */
  newGameSessionsPerCreator?: number;
  /** The time span used in evaluating the resource creation limit policy. */
  policyPeriodInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameSessionCreationLimitPolicySchema: Schema<GameSessionCreationLimitPolicy> =
  s.object<GameSessionCreationLimitPolicy>(
    {
      newGameSessionsPerCreator: s.optional(s.int()),
      policyPeriodInMinutes: s.optional(s.int()),
      _keysMap: {
        newGameSessionsPerCreator: "NewGameSessionsPerCreator",
        policyPeriodInMinutes: "PolicyPeriodInMinutes",
      },
    },
    { additionalProperties: s.json() },
  );
