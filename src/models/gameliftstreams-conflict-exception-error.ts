import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GameliftstreamsConflictExceptionError = {
  /** Description of the error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameliftstreamsConflictExceptionErrorSchema: Schema<GameliftstreamsConflictExceptionError> =
  s.object<GameliftstreamsConflictExceptionError>(
    {
      message: s.string(),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
