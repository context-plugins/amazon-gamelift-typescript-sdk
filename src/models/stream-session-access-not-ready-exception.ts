import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamSessionAccessNotReadyException = {
  /** Description of the error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSessionAccessNotReadyExceptionSchema: Schema<StreamSessionAccessNotReadyException> =
  s.object<StreamSessionAccessNotReadyException>(
    {
      message: s.string(),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
