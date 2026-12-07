import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { desiredPlayerSessionSchema, type DesiredPlayerSession } from "./desired-player-session.js";
import { gamePropertySchema, type GameProperty } from "./game-property.js";
import { playerLatencySchema, type PlayerLatency } from "./player-latency.js";
import {
  priorityConfigurationOverrideSchema,
  type PriorityConfigurationOverride,
} from "./priority-configuration-override.js";

export type StartGameSessionPlacementInput = {
  /**
   * A unique identifier to assign to the new game session placement. This value is
   * developer-defined. The value must be unique across all Regions and cannot be reused.
   */
  placementId: string;
  /**
   * Name of the queue to use to place the new game session. You can use either the queue name or
   * ARN value.
   */
  gameSessionQueueName: string;
  /**
   * A set of key-value pairs that can store custom data in a game session. For example: {"Key":
   * "difficulty", "Value": "novice"}. Avoid using periods (".") in property keys if you plan to
   * search for game sessions by properties. Property keys containing periods cannot be searched and
   * will be filtered out from search results due to search index limitations. If you use
   * SearchGameSessions API, there is a limit of 500 game property keys across all game sessions and
   * all fleets per region. If the limit is exceeded, there will potentially be game session entries
   * missing from SearchGameSessions API results
   */
  gameProperties?: GameProperty[];
  /** The maximum number of players that can be connected simultaneously to the game session. */
  maximumPlayerSessionCount: number;
  /**
   * A descriptive label that is associated with a game session. Session names do not need to be
   * unique.
   */
  gameSessionName?: string;
  /**
   * A set of values, expressed in milliseconds, that indicates the amount of latency that a player
   * experiences when connected to a fleet location (Amazon Web Services Regions or custom locations
   * for Amazon GameLift Servers Anywhere fleets). This information is used to try to place the new
   * game session where it can offer the best possible gameplay experience for the players.
   */
  playerLatencies?: PlayerLatency[];
  /** Set of information on each player to create a player session for. */
  desiredPlayerSessions?: DesiredPlayerSession[];
  /**
   * A set of custom game session properties, formatted as a single string value. This data is
   * passed to a game server process with a request to start a new game session. For more
   * information, see Start a game session.
   */
  gameSessionData?: string;
  priorityConfigurationOverride?: PriorityConfigurationOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startGameSessionPlacementInputSchema: Schema<StartGameSessionPlacementInput> =
  s.object<StartGameSessionPlacementInput>(
    {
      placementId: s.string(),
      gameSessionQueueName: s.string(),
      gameProperties: s.optional(s.array(s.lazy(() => gamePropertySchema))),
      maximumPlayerSessionCount: s.int(),
      gameSessionName: s.optional(s.string()),
      playerLatencies: s.optional(s.array(s.lazy(() => playerLatencySchema))),
      desiredPlayerSessions: s.optional(s.array(s.lazy(() => desiredPlayerSessionSchema))),
      gameSessionData: s.optional(s.string()),
      priorityConfigurationOverride: s.optional(s.lazy(() => priorityConfigurationOverrideSchema)),
      _keysMap: {
        placementId: "PlacementId",
        gameSessionQueueName: "GameSessionQueueName",
        gameProperties: "GameProperties",
        maximumPlayerSessionCount: "MaximumPlayerSessionCount",
        gameSessionName: "GameSessionName",
        playerLatencies: "PlayerLatencies",
        desiredPlayerSessions: "DesiredPlayerSessions",
        gameSessionData: "GameSessionData",
        priorityConfigurationOverride: "PriorityConfigurationOverride",
      },
    },
    { additionalProperties: s.json() },
  );
