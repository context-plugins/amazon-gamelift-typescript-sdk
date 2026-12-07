import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Name of the Amazon GameLift Servers-defined metric that is used to trigger a scaling adjustment.
 * For detailed descriptions of fleet metrics, see Monitor Amazon GameLift Servers with Amazon
 * CloudWatch. ActivatingGameSessions -- Game sessions in the process of being created.
 * ActiveGameSessions -- Game sessions that are currently running. ActiveInstances -- Fleet
 * instances that are currently running at least one game session. AvailableGameSessions --
 * Additional game sessions that a fleet could host simultaneously, given current capacity.
 * AvailablePlayerSessions -- Empty player slots in currently
 */
export const MetricName = {
  ActivatingGameSessions: "ActivatingGameSessions",
  ActiveGameSessions: "ActiveGameSessions",
  ActiveInstances: "ActiveInstances",
  AvailableGameSessions: "AvailableGameSessions",
  AvailablePlayerSessions: "AvailablePlayerSessions",
  CurrentPlayerSessions: "CurrentPlayerSessions",
  IdleInstances: "IdleInstances",
  PercentAvailableGameSessions: "PercentAvailableGameSessions",
  PercentIdleInstances: "PercentIdleInstances",
  QueueDepth: "QueueDepth",
  WaitTime: "WaitTime",
  ConcurrentActivatableGameSessions: "ConcurrentActivatableGameSessions",
} as const;
export type MetricName = (typeof MetricName)[keyof typeof MetricName] | (string & {});

export const metricNameSchema: EnumSchema<MetricName> = s.enumOf<MetricName>(MetricName);
