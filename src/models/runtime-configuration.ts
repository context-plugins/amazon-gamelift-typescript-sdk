import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serverProcessSchema, type ServerProcess } from "./server-process.js";

export type RuntimeConfiguration = {
  /**
   * A collection of server process configurations that identify what server processes to run on
   * fleet computes.
   */
  serverProcesses?: ServerProcess[];
  /**
   * The number of game sessions in status ACTIVATING to allow on an instance or compute. This
   * setting limits the instance resources that can be used for new game activations at any one
   * time.
   */
  maxConcurrentGameSessionActivations?: number;
  /**
   * The maximum amount of time (in seconds) allowed to launch a new game session and have it report
   * ready to host players. During this time, the game session is in status ACTIVATING. If the game
   * session does not become active before the timeout, it is ended and the game session status is
   * changed to TERMINATED.
   */
  gameSessionActivationTimeoutSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeConfigurationSchema: Schema<RuntimeConfiguration> = s.object<RuntimeConfiguration>(
  {
    serverProcesses: s.optional(s.array(s.lazy(() => serverProcessSchema))),
    maxConcurrentGameSessionActivations: s.optional(s.int()),
    gameSessionActivationTimeoutSeconds: s.optional(s.int()),
    _keysMap: {
      serverProcesses: "ServerProcesses",
      maxConcurrentGameSessionActivations: "MaxConcurrentGameSessionActivations",
      gameSessionActivationTimeoutSeconds: "GameSessionActivationTimeoutSeconds",
    },
  },
  { additionalProperties: s.json() },
);
