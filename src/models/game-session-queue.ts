import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterConfigurationSchema, type FilterConfiguration } from "./filter-configuration.js";
import {
  gameSessionQueueDestinationSchema,
  type GameSessionQueueDestination,
} from "./game-session-queue-destination.js";
import {
  gameSessionQueueLogConfigurationSchema,
  type GameSessionQueueLogConfiguration,
} from "./game-session-queue-log-configuration.js";
import { playerLatencyPolicySchema, type PlayerLatencyPolicy } from "./player-latency-policy.js";
import { priorityConfigurationSchema, type PriorityConfiguration } from "./priority-configuration.js";

export type GameSessionQueue = {
  /**
   * A descriptive label that is associated with game session queue. Queue names must be unique
   * within each Region.
   */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers game session queue
   * resource and uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::gamesessionqueue/. In a Amazon GameLift Servers game session queue ARN, the
   * resource ID matches the Name value.
   */
  gameSessionQueueArn?: string;
  /**
   * The maximum time, in seconds, that a new game session placement request remains in the queue.
   * When a request exceeds this time, the game session placement changes to a TIMED_OUT status. The
   * minimum value is 10 and the maximum value is 600.
   */
  timeoutInSeconds?: number;
  /**
   * A set of policies that enforce a sliding cap on player latency when processing game sessions
   * placement requests. Use multiple policies to gradually relax the cap over time if Amazon
   * GameLift Servers can't make a placement. Policies are evaluated in order starting with the
   * lowest maximum latency value.
   */
  playerLatencyPolicies?: PlayerLatencyPolicy[];
  /**
   * A list of fleets and/or fleet aliases that can be used to fulfill game session placement
   * requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN,
   * and are listed in order of placement preference.
   */
  destinations?: GameSessionQueueDestination[];
  filterConfiguration?: FilterConfiguration;
  priorityConfiguration?: PriorityConfiguration;
  /** Information that is added to all events that are related to this game session queue. */
  customEventData?: string;
  /**
   * An SNS topic ARN that is set up to receive game session placement notifications. See Setting up
   * notifications for game session placement.
   */
  notificationTarget?: string;
  logConfiguration?: GameSessionQueueLogConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameSessionQueueSchema: Schema<GameSessionQueue> = s.object<GameSessionQueue>(
  {
    name: s.optional(s.string()),
    gameSessionQueueArn: s.optional(s.string()),
    timeoutInSeconds: s.optional(s.int()),
    playerLatencyPolicies: s.optional(s.array(s.lazy(() => playerLatencyPolicySchema))),
    destinations: s.optional(s.array(s.lazy(() => gameSessionQueueDestinationSchema))),
    filterConfiguration: s.optional(s.lazy(() => filterConfigurationSchema)),
    priorityConfiguration: s.optional(s.lazy(() => priorityConfigurationSchema)),
    customEventData: s.optional(s.string()),
    notificationTarget: s.optional(s.string()),
    logConfiguration: s.optional(s.lazy(() => gameSessionQueueLogConfigurationSchema)),
    _keysMap: {
      name: "Name",
      gameSessionQueueArn: "GameSessionQueueArn",
      timeoutInSeconds: "TimeoutInSeconds",
      playerLatencyPolicies: "PlayerLatencyPolicies",
      destinations: "Destinations",
      filterConfiguration: "FilterConfiguration",
      priorityConfiguration: "PriorityConfiguration",
      customEventData: "CustomEventData",
      notificationTarget: "NotificationTarget",
      logConfiguration: "LogConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
