import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies the Amazon GameLift Servers resource
   * that you want to retrieve tags for. Amazon GameLift Servers includes resource ARNs in the data
   * object for the resource. You can retrieve the ARN by calling a List or Describe operation for
   * the resource type.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceRequestSchema: Schema<ListTagsForResourceRequest> =
  s.object<ListTagsForResourceRequest>(
    {
      resourceArn: s.string(),
      _keysMap: {
        resourceArn: "ResourceARN",
      },
    },
    { additionalProperties: s.json() },
  );
