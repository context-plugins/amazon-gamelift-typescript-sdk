import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetGameSessionLogUrlOutput = {
  /**
   * Location of the requested game session logs, available for download. This URL is valid for 15
   * minutes, after which S3 will reject any download request using this URL. You can request a new
   * URL any time within the 14-day period that the logs are retained.
   */
  preSignedUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGameSessionLogUrlOutputSchema: Schema<GetGameSessionLogUrlOutput> =
  s.object<GetGameSessionLogUrlOutput>(
    {
      preSignedUrl: s.optional(s.string()),
      _keysMap: {
        preSignedUrl: "PreSignedUrl",
      },
    },
    { additionalProperties: s.json() },
  );
