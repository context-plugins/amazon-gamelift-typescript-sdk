import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStreamSessionConnectionOutput = {
  /** The WebRTC answer string that the stream server generates in response to the SignalRequest. */
  signalResponse?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStreamSessionConnectionOutputSchema: Schema<CreateStreamSessionConnectionOutput> =
  s.object<CreateStreamSessionConnectionOutput>(
    {
      signalResponse: s.optional(s.string()),
      _keysMap: {
        signalResponse: "SignalResponse",
      },
    },
    { additionalProperties: s.json() },
  );
