import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies the Amazon GameLift Servers resource
   * that you want to assign tags to. Amazon GameLift Servers includes resource ARNs in the data
   * object for the resource. You can retrieve the ARN by calling a List or Describe operation for
   * the resource type.
   */
  resourceArn: string;
  /**
   * A list of one or more tags to assign to the specified Amazon GameLift Servers resource. Tags
   * are developer-defined and structured as key-value pairs. The maximum tag limit may be lower
   * than stated. See Tagging Amazon Web Services Resources for tagging limits.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceArn: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      resourceArn: "ResourceARN",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
