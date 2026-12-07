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
import { tagSchema, type Tag } from "./tag.js";

export type CreateGameSessionQueueInput = {
  /**
   * A descriptive label that is associated with game session queue. Queue names must be unique
   * within each Region.
   */
  name: string;
  /**
   * The maximum time, in seconds, that a new game session placement request remains in the queue.
   * When a request exceeds this time, the game session placement changes to a TIMED_OUT status. If
   * you don't specify a request timeout, the queue uses a default value. The minimum value is 10
   * and the maximum value is 600.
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
  /** Information to be added to all events that are related to this game session queue. */
  customEventData?: string;
  /**
   * An SNS topic ARN that is set up to receive game session placement notifications. See Setting up
   * notifications for game session placement.
   */
  notificationTarget?: string;
  /**
   * A list of labels to assign to the new game session queue resource. Tags are developer-defined
   * key-value pairs. Tagging Amazon Web Services resources is useful for resource management,
   * access management and cost allocation. For more information, see Tagging Amazon Web Services
   * Resources in the Amazon Web Services General Reference.
   */
  tags?: Tag[];
  logConfiguration?: GameSessionQueueLogConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGameSessionQueueInputSchema: Schema<CreateGameSessionQueueInput> =
  s.object<CreateGameSessionQueueInput>(
    {
      name: s.string(),
      timeoutInSeconds: s.optional(s.int()),
      playerLatencyPolicies: s.optional(s.array(s.lazy(() => playerLatencyPolicySchema))),
      destinations: s.optional(s.array(s.lazy(() => gameSessionQueueDestinationSchema))),
      filterConfiguration: s.optional(s.lazy(() => filterConfigurationSchema)),
      priorityConfiguration: s.optional(s.lazy(() => priorityConfigurationSchema)),
      customEventData: s.optional(s.string()),
      notificationTarget: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      logConfiguration: s.optional(s.lazy(() => gameSessionQueueLogConfigurationSchema)),
      _keysMap: {
        name: "Name",
        timeoutInSeconds: "TimeoutInSeconds",
        playerLatencyPolicies: "PlayerLatencyPolicies",
        destinations: "Destinations",
        filterConfiguration: "FilterConfiguration",
        priorityConfiguration: "PriorityConfiguration",
        customEventData: "CustomEventData",
        notificationTarget: "NotificationTarget",
        tags: "Tags",
        logConfiguration: "LogConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
