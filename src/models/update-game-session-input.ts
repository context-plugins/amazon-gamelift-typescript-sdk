import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gamePropertySchema, type GameProperty } from "./game-property.js";
import {
  playerSessionCreationPolicyUpdateGameSessionInputSchema,
  type PlayerSessionCreationPolicyUpdateGameSessionInput,
} from "./player-session-creation-policy-update-game-session-input.js";
import {
  protectionPolicyUpdateGameSessionInputSchema,
  type ProtectionPolicyUpdateGameSessionInput,
} from "./protection-policy-update-game-session-input.js";

export type UpdateGameSessionInput = {
  /**
   * An identifier for the game session that is unique across all regions to update. The value is
   * always a full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId: string;
  /** The maximum number of players that can be connected simultaneously to the game session. */
  maximumPlayerSessionCount?: number;
  /**
   * A descriptive label that is associated with a game session. Session names do not need to be
   * unique.
   */
  name?: string;
  /** A policy that determines whether the game session is accepting new players. */
  playerSessionCreationPolicy?: PlayerSessionCreationPolicyUpdateGameSessionInput;
  /**
   * Game session protection policy to apply to this game session only. NoProtection -- The game
   * session can be terminated during a scale-down event. FullProtection -- If the game session is
   * in an ACTIVE status, it cannot be terminated during a scale-down event.
   */
  protectionPolicy?: ProtectionPolicyUpdateGameSessionInput;
  /**
   * A set of key-value pairs that can store custom data in a game session. For example: {"Key":
   * "difficulty", "Value": "novice"}. You can use this parameter to modify game properties in an
   * active game session. This action adds new properties and modifies existing properties. There is
   * no way to delete properties. For an example, see Update the value of a game property. Avoid
   * using periods (".") in property keys if you plan to search for game sessions by properties.
   * Property keys containing periods cannot be searched and will be filtered out from search
   * results due to search index limitations. If yo
   */
  gameProperties?: GameProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGameSessionInputSchema: Schema<UpdateGameSessionInput> = s.object<UpdateGameSessionInput>(
  {
    gameSessionId: s.string(),
    maximumPlayerSessionCount: s.optional(s.int()),
    name: s.optional(s.string()),
    playerSessionCreationPolicy: s.optional(
      s.lazy(() => playerSessionCreationPolicyUpdateGameSessionInputSchema),
    ),
    protectionPolicy: s.optional(s.lazy(() => protectionPolicyUpdateGameSessionInputSchema)),
    gameProperties: s.optional(s.array(s.lazy(() => gamePropertySchema))),
    _keysMap: {
      gameSessionId: "GameSessionId",
      maximumPlayerSessionCount: "MaximumPlayerSessionCount",
      name: "Name",
      playerSessionCreationPolicy: "PlayerSessionCreationPolicy",
      protectionPolicy: "ProtectionPolicy",
      gameProperties: "GameProperties",
    },
  },
  { additionalProperties: s.json() },
);
