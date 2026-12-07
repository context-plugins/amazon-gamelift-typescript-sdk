import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStreamSessionAdminShellOutput = {
  /**
   * An Amazon Web Services Systems Manager session identifier that uniquely identifies the
   * requested terminal session. Use this value with the Amazon Web Services Systems Manager Session
   * Manager plugin.
   */
  sessionId?: string;
  /**
   * An Amazon Web Services Systems Manager WebSocket connection endpoint for the requested terminal
   * session.
   */
  streamUrl?: string;
  /**
   * An Amazon Web Services Systems Manager authentication token that authenticates your access to
   * the session ID and WebSocket URL. This token must be treated with the same level of security as
   * other user credentials. The token value is only valid for establishing a new connection within
   * 60 seconds of generation.
   */
  tokenValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStreamSessionAdminShellOutputSchema: Schema<CreateStreamSessionAdminShellOutput> =
  s.object<CreateStreamSessionAdminShellOutput>(
    {
      sessionId: s.optional(s.string()),
      streamUrl: s.optional(s.string()),
      tokenValue: s.optional(s.string()),
      _keysMap: {
        sessionId: "SessionId",
        streamUrl: "StreamUrl",
        tokenValue: "TokenValue",
      },
    },
    { additionalProperties: s.json() },
  );
