import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backfillModeSchema, type BackfillMode } from "./backfill-mode.js";
import { flexMatchModeSchema, type FlexMatchMode } from "./flex-match-mode.js";
import { gamePropertySchema, type GameProperty } from "./game-property.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateMatchmakingConfigurationInput = {
  /**
   * A unique identifier for the matchmaking configuration. This name is used to identify the
   * configuration associated with a matchmaking request or ticket.
   */
  name: string;
  /** A human-readable description of the matchmaking configuration. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers game session queue
   * resource and uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::gamesessionqueue/. Queues can be located in any Region. Queues are used to
   * start new Amazon GameLift Servers-hosted game sessions for matches that are created with this
   * matchmaking configuration. A matchmaking configuration supports only one queue; if you specify
   * more than one ARN, the request fails with an InvalidRequestException. If FlexMatchMode is set
   * to STANDALONE, do not set this parameter.
   */
  gameSessionQueueArns?: string[];
  /**
   * The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing
   * out. Requests that fail due to timing out can be resubmitted as needed.
   */
  requestTimeoutSeconds: number;
  /**
   * The length of time (in seconds) to wait for players to accept a proposed match, if acceptance
   * is required.
   */
  acceptanceTimeoutSeconds?: number;
  /**
   * A flag that determines whether a match that was created with this configuration must be
   * accepted by the matched players. To require acceptance, set to TRUE. With this option enabled,
   * matchmaking tickets use the status REQUIRES_ACCEPTANCE to indicate when a completed potential
   * match is waiting for player acceptance.
   */
  acceptanceRequired: boolean;
  /**
   * A unique identifier for the matchmaking rule set to use with this configuration. You can use
   * either the rule set name or ARN value. A matchmaking configuration can only use rule sets that
   * are defined in the same Region.
   */
  ruleSetName: string;
  /**
   * An SNS topic ARN that is set up to receive matchmaking notifications. See Setting up
   * notifications for matchmaking for more information.
   */
  notificationTarget?: string;
  /**
   * The number of player slots in a match to keep open for future players. For example, if the
   * configuration's rule set specifies a match for a single 12-person team, and the additional
   * player count is set to 2, only 10 players are selected for the match. This parameter is not
   * used if FlexMatchMode is set to STANDALONE.
   */
  additionalPlayerCount?: number;
  /** Information to be added to all events related to this matchmaking configuration. */
  customEventData?: string;
  /**
   * A set of key-value pairs that can store custom data in a game session. For example: {"Key":
   * "difficulty", "Value": "novice"}. This information is added to the new GameSession object that
   * is created for a successful match. This parameter is not used if FlexMatchMode is set to
   * STANDALONE. Avoid using periods (".") in property keys if you plan to search for game sessions
   * by properties. Property keys containing periods cannot be searched and will be filtered out
   * from search results due to search index limitations. If you use SearchGameSessions API, there
   * is a limit of 500 game property keys across
   */
  gameProperties?: GameProperty[];
  /**
   * A set of custom game session properties, formatted as a single string value. This data is
   * passed to a game server process with a request to start a new game session. For more
   * information, see Start a game session. This information is added to the new GameSession object
   * that is created for a successful match. This parameter is not used if FlexMatchMode is set to
   * STANDALONE.
   */
  gameSessionData?: string;
  /**
   * The method used to backfill game sessions that are created with this matchmaking configuration.
   * Specify MANUAL when your game manages backfill requests manually or does not use the match
   * backfill feature. Specify AUTOMATIC to have Amazon GameLift Servers create a backfill request
   * whenever a game session has one or more open slots. Learn more about manual and automatic
   * backfill in Backfill Existing Games with FlexMatch. Automatic backfill is not available when
   * FlexMatchMode is set to STANDALONE.
   */
  backfillMode?: BackfillMode;
  /**
   * Indicates whether this matchmaking configuration is being used with Amazon GameLift Servers
   * hosting or as a standalone matchmaking solution. STANDALONE - FlexMatch forms matches and
   * returns match information, including players and team assignments, in a MatchmakingSucceeded
   * event. WITH_QUEUE - FlexMatch forms matches and uses the specified Amazon GameLift Servers
   * queue to start a game session for the match.
   */
  flexMatchMode?: FlexMatchMode;
  /**
   * A list of labels to assign to the new matchmaking configuration resource. Tags are
   * developer-defined key-value pairs. Tagging Amazon Web Services resources is useful for resource
   * management, access management and cost allocation. For more information, see Tagging Amazon Web
   * Services Resources in the Amazon Web Services General Reference.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMatchmakingConfigurationInputSchema: Schema<CreateMatchmakingConfigurationInput> =
  s.object<CreateMatchmakingConfigurationInput>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      gameSessionQueueArns: s.optional(s.array(s.string())),
      requestTimeoutSeconds: s.int(),
      acceptanceTimeoutSeconds: s.optional(s.int()),
      acceptanceRequired: s.boolean(),
      ruleSetName: s.string(),
      notificationTarget: s.optional(s.string()),
      additionalPlayerCount: s.optional(s.int()),
      customEventData: s.optional(s.string()),
      gameProperties: s.optional(s.array(s.lazy(() => gamePropertySchema))),
      gameSessionData: s.optional(s.string()),
      backfillMode: s.optional(s.lazy(() => backfillModeSchema)),
      flexMatchMode: s.optional(s.lazy(() => flexMatchModeSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        name: "Name",
        description: "Description",
        gameSessionQueueArns: "GameSessionQueueArns",
        requestTimeoutSeconds: "RequestTimeoutSeconds",
        acceptanceTimeoutSeconds: "AcceptanceTimeoutSeconds",
        acceptanceRequired: "AcceptanceRequired",
        ruleSetName: "RuleSetName",
        notificationTarget: "NotificationTarget",
        additionalPlayerCount: "AdditionalPlayerCount",
        customEventData: "CustomEventData",
        gameProperties: "GameProperties",
        gameSessionData: "GameSessionData",
        backfillMode: "BackfillMode",
        flexMatchMode: "FlexMatchMode",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
