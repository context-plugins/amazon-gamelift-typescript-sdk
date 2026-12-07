import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamgroupsDisassociationsRequest = {
  /**
   * A set of applications that you want to disassociate from the stream group. This value is a set
   * of either Amazon Resource Names (ARN) or IDs that uniquely identify application resources.
   * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example
   * ID: a-9ZY8X7Wv6.
   */
  applicationIdentifiers: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamgroupsDisassociationsRequestSchema: Schema<StreamgroupsDisassociationsRequest> =
  s.object<StreamgroupsDisassociationsRequest>(
    {
      applicationIdentifiers: s.array(s.string()),
      _keysMap: {
        applicationIdentifiers: "ApplicationIdentifiers",
      },
    },
    { additionalProperties: s.json() },
  );
