import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamgroupsStreamsessionsConnectionsRequest = {
  /**
   * A unique identifier that represents a client request. The request is idempotent, which ensures
   * that an API request completes only once. When users send a request, Amazon GameLift Streams
   * automatically populates this field.
   */
  clientToken?: string;
  /**
   * A WebRTC ICE offer string to use when initializing a WebRTC connection. The offer is a very
   * long JSON string. Provide the string as a text value in quotes. The offer must be newly
   * generated, not the same offer provided to StartStreamSession.
   */
  signalRequest: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamgroupsStreamsessionsConnectionsRequestSchema: Schema<StreamgroupsStreamsessionsConnectionsRequest> =
  s.object<StreamgroupsStreamsessionsConnectionsRequest>(
    {
      clientToken: s.optional(s.string()),
      signalRequest: s.string(),
      _keysMap: {
        clientToken: "ClientToken",
        signalRequest: "SignalRequest",
      },
    },
    { additionalProperties: s.json() },
  );
