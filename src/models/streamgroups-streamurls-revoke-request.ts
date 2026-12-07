import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revocationModeSchema, type RevocationMode } from "./revocation-mode.js";

export type StreamgroupsStreamurlsRevokeRequest = {
  /**
   * Controls what happens to running stream sessions when you revoke the stream URL. If you do not
   * specify a value, the default is REVOKE_URL. Possible values include the following: REVOKE_URL:
   * Stops the stream URL from starting new stream sessions. Running sessions continue until they
   * end. REVOKE_AND_TERMINATE_SESSIONS: Stops new stream sessions and ends any running stream
   * sessions.
   */
  revocationMode?: RevocationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamgroupsStreamurlsRevokeRequestSchema: Schema<StreamgroupsStreamurlsRevokeRequest> =
  s.object<StreamgroupsStreamurlsRevokeRequest>(
    {
      revocationMode: s.optional(s.lazy(() => revocationModeSchema)),
      _keysMap: {
        revocationMode: "RevocationMode",
      },
    },
    { additionalProperties: s.json() },
  );
