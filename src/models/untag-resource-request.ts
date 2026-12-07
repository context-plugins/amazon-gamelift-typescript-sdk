import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies the Amazon GameLift Servers resource
   * that you want to remove tags from. Amazon GameLift Servers includes resource ARNs in the data
   * object for the resource. You can retrieve the ARN by calling a List or Describe operation for
   * the resource type.
   */
  resourceArn: string;
  /**
   * A list of one or more tag keys to remove from the specified Amazon GameLift Servers resource.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceArn: s.string(),
    tagKeys: s.array(s.string()),
    _keysMap: {
      resourceArn: "ResourceARN",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
