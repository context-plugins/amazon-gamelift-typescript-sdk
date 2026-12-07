import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerHealthCheck = {
  /**
   * A string array that specifies the command that the container runs to determine if it's healthy.
   */
  command: string[];
  /** The time period (in seconds) between each health check. */
  interval?: number;
  /**
   * The number of times to retry a failed health check before flagging the container unhealthy. The
   * first run of the command does not count as a retry.
   */
  retries?: number;
  /**
   * The optional grace period (in seconds) to give a container time to bootstrap before the first
   * failed health check counts toward the number of retries.
   */
  startPeriod?: number;
  /**
   * The time period (in seconds) to wait for a health check to succeed before counting a failed
   * health check.
   */
  timeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerHealthCheckSchema: Schema<ContainerHealthCheck> = s.object<ContainerHealthCheck>(
  {
    command: s.array(s.string()),
    interval: s.optional(s.int()),
    retries: s.optional(s.int()),
    startPeriod: s.optional(s.int()),
    timeout: s.optional(s.int()),
    _keysMap: {
      command: "Command",
      interval: "Interval",
      retries: "Retries",
      startPeriod: "StartPeriod",
      timeout: "Timeout",
    },
  },
  { additionalProperties: s.json() },
);
