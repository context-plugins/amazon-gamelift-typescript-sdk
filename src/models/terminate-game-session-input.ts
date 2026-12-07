import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { terminationModeSchema, type TerminationMode } from "./termination-mode.js";

export type TerminateGameSessionInput = {
  /**
   * An identifier for the game session that is unique across all regions to be terminated. The
   * value is always a full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId: string;
  /**
   * The method to use to terminate the game session. Available methods include:
   * TRIGGER_ON_PROCESS_TERMINATE – Prompts the Amazon GameLift Servers service to send an
   * OnProcessTerminate() callback to the server process and initiate the normal game session
   * shutdown sequence. The OnProcessTerminate method, which is implemented in the game server code,
   * must include a call to the server SDK action ProcessEnding(), which is how the server process
   * signals to Amazon GameLift Servers that a game session is ending. If the server process doesn't
   * call ProcessEnding(), the game session termination won't conclu
   */
  terminationMode: TerminationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const terminateGameSessionInputSchema: Schema<TerminateGameSessionInput> =
  s.object<TerminateGameSessionInput>(
    {
      gameSessionId: s.string(),
      terminationMode: terminationModeSchema,
      _keysMap: {
        gameSessionId: "GameSessionId",
        terminationMode: "TerminationMode",
      },
    },
    { additionalProperties: s.json() },
  );
