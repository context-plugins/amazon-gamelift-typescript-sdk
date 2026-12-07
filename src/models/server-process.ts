import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerProcess = {
  /**
   * The location of a game build executable or Realtime script. Game builds and Realtime scripts
   * are installed on instances at the root: Windows (custom game builds only): C:\game. Example:
   * "C:\game\MyGame\server.exe" Linux: /local/game. Examples: "/local/game/MyGame/server.exe" or
   * "/local/game/MyRealtimeScript.js" Amazon GameLift Servers doesn't support the use of setup
   * scripts that launch the game executable. For custom game builds, this parameter must indicate
   * the executable that calls the server SDK operations initSDK() and ProcessReady().
   */
  launchPath: string;
  /**
   * An optional list of parameters to pass to the server executable or Realtime script on launch.
   */
  parameters?: string;
  /**
   * The number of server processes using this configuration that run concurrently on each instance
   * or compute.
   */
  concurrentExecutions: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverProcessSchema: Schema<ServerProcess> = s.object<ServerProcess>(
  {
    launchPath: s.string(),
    parameters: s.optional(s.string()),
    concurrentExecutions: s.int(),
    _keysMap: {
      launchPath: "LaunchPath",
      parameters: "Parameters",
      concurrentExecutions: "ConcurrentExecutions",
    },
  },
  { additionalProperties: s.json() },
);
