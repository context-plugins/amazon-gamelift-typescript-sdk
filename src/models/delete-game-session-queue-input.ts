import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGameSessionQueueInput = {
  /**
   * A descriptive label that is associated with game session queue. Queue names must be unique
   * within each Region. You can use either the queue ID or ARN value.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGameSessionQueueInputSchema: Schema<DeleteGameSessionQueueInput> =
  s.object<DeleteGameSessionQueueInput>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
