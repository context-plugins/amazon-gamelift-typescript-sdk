import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  backfillModeMatchmakingConfigurationSchema,
  type BackfillModeMatchmakingConfiguration,
} from "./backfill-mode-matchmaking-configuration.js";
import { flexMatchModeSchema, type FlexMatchMode } from "./flex-match-mode.js";
import { gamePropertySchema, type GameProperty } from "./game-property.js";

export type MatchmakingConfiguration = {
  /**
   * A unique identifier for the matchmaking configuration. This name is used to identify the
   * configuration associated with a matchmaking request or ticket.
   */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers matchmaking
   * configuration resource and uniquely identifies it. ARNs are unique across all Regions. Format
   * is arn:aws:gamelift:::matchmakingconfiguration/. In a Amazon GameLift Servers configuration
   * ARN, the resource ID matches the Name value.
   */
  configurationArn?: string;
  /** A descriptive label that is associated with matchmaking configuration. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers game session queue
   * resource and uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::gamesessionqueue/. Queues can be located in any Region. Queues are used to
   * start new Amazon GameLift Servers-hosted game sessions for matches that are created with this
   * matchmaking configuration. This property is not set when FlexMatchMode is set to STANDALONE.
   */
  gameSessionQueueArns?: string[];
  /**
   * The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing
   * out. Requests that fail due to timing out can be resubmitted as needed.
   */
  requestTimeoutSeconds?: number;
  /**
   * The length of time (in seconds) to wait for players to accept a proposed match, if acceptance
   * is required. If any player rejects the match or fails to accept before the timeout, the ticket
   * continues to look for an acceptable match.
   */
  acceptanceTimeoutSeconds?: number;
  /**
   * A flag that indicates whether a match that was created with this configuration must be accepted
   * by the matched players. To require acceptance, set to TRUE. When this option is enabled,
   * matchmaking tickets use the status REQUIRES_ACCEPTANCE to indicate when a completed potential
   * match is waiting for player acceptance.
   */
  acceptanceRequired?: boolean;
  /**
   * A unique identifier for the matchmaking rule set to use with this configuration. A matchmaking
   * configuration can only use rule sets that are defined in the same Region.
   */
  ruleSetName?: string;
  /**
   * The Amazon Resource Name (ARN) associated with the GameLift matchmaking rule set resource that
   * this configuration uses.
   */
  ruleSetArn?: string;
  /** An SNS topic ARN that is set up to receive matchmaking notifications. */
  notificationTarget?: string;
  /**
   * The number of player slots in a match to keep open for future players. For example, if the
   * configuration's rule set specifies a match for a single 12-person team, and the additional
   * player count is set to 2, only 10 players are selected for the match. This parameter is not
   * used when FlexMatchMode is set to STANDALONE.
   */
  additionalPlayerCount?: number;
  /** Information to attach to all events related to the matchmaking configuration. */
  customEventData?: string;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /**
   * A set of key-value pairs that can store custom data in a game session. For example: {"Key":
   * "difficulty", "Value": "novice"}. This information is added to the new GameSession object that
   * is created for a successful match. This parameter is not used when FlexMatchMode is set to
   * STANDALONE. Avoid using periods (".") in property keys if you plan to search for game sessions
   * by properties. Property keys containing periods cannot be searched and will be filtered out
   * from search results due to search index limitations. If you use SearchGameSessions API, there
   * is a limit of 500 game property keys acro
   */
  gameProperties?: GameProperty[];
  /**
   * A set of custom game session properties, formatted as a single string value. This data is
   * passed to a game server process with a request to start a new game session. For more
   * information, see Start a game session. This information is added to the new GameSession object
   * that is created for a successful match. This parameter is not used when FlexMatchMode is set to
   * STANDALONE.
   */
  gameSessionData?: string;
  /**
   * The method used to backfill game sessions created with this matchmaking configuration. MANUAL
   * indicates that the game makes backfill requests or does not use the match backfill feature.
   * AUTOMATIC indicates that GameLift creates backfill requests whenever a game session has one or
   * more open slots. Learn more about manual and automatic backfill in Backfill existing games with
   * FlexMatch. Automatic backfill is not available when FlexMatchMode is set to STANDALONE.
   */
  backfillMode?: BackfillModeMatchmakingConfiguration;
  /**
   * Indicates whether this matchmaking configuration is being used with Amazon GameLift Servers
   * hosting or as a standalone matchmaking solution. STANDALONE - FlexMatch forms matches and
   * returns match information, including players and team assignments, in a MatchmakingSucceeded
   * event. WITH_QUEUE - FlexMatch forms matches and uses the specified Amazon GameLift Servers
   * queue to start a game session for the match.
   */
  flexMatchMode?: FlexMatchMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchmakingConfigurationSchema: Schema<MatchmakingConfiguration> =
  s.object<MatchmakingConfiguration>(
    {
      name: s.optional(s.string()),
      configurationArn: s.optional(s.string()),
      description: s.optional(s.string()),
      gameSessionQueueArns: s.optional(s.array(s.string())),
      requestTimeoutSeconds: s.optional(s.int()),
      acceptanceTimeoutSeconds: s.optional(s.int()),
      acceptanceRequired: s.optional(s.boolean()),
      ruleSetName: s.optional(s.string()),
      ruleSetArn: s.optional(s.string()),
      notificationTarget: s.optional(s.string()),
      additionalPlayerCount: s.optional(s.int()),
      customEventData: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      gameProperties: s.optional(s.array(s.lazy(() => gamePropertySchema))),
      gameSessionData: s.optional(s.string()),
      backfillMode: s.optional(s.lazy(() => backfillModeMatchmakingConfigurationSchema)),
      flexMatchMode: s.optional(s.lazy(() => flexMatchModeSchema)),
      _keysMap: {
        name: "Name",
        configurationArn: "ConfigurationArn",
        description: "Description",
        gameSessionQueueArns: "GameSessionQueueArns",
        requestTimeoutSeconds: "RequestTimeoutSeconds",
        acceptanceTimeoutSeconds: "AcceptanceTimeoutSeconds",
        acceptanceRequired: "AcceptanceRequired",
        ruleSetName: "RuleSetName",
        ruleSetArn: "RuleSetArn",
        notificationTarget: "NotificationTarget",
        additionalPlayerCount: "AdditionalPlayerCount",
        customEventData: "CustomEventData",
        creationTime: "CreationTime",
        gameProperties: "GameProperties",
        gameSessionData: "GameSessionData",
        backfillMode: "BackfillMode",
        flexMatchMode: "FlexMatchMode",
      },
    },
    { additionalProperties: s.json() },
  );
