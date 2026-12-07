import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateScriptInput = {
  /**
   * A descriptive label that is associated with a script. Script names do not need to be unique.
   * You can use UpdateScript to change this value later.
   */
  name?: string;
  /**
   * Version information that is associated with a build or script. Version strings do not need to
   * be unique. You can use UpdateScript to change this value later.
   */
  version?: string;
  storageLocation?: S3Location;
  /**
   * A data object containing your Realtime scripts and dependencies as a zip file. The zip file can
   * have one or multiple files. Maximum size of a zip file is 5 MB. When using the Amazon Web
   * Services CLI tool to create a script, this parameter is set to the zip file name. It must be
   * prepended with the string "fileb://" to indicate that the file data is a binary object. For
   * example: --zip-file fileb://myRealtimeScript.zip.
   */
  zipFile?: string;
  /**
   * A list of labels to assign to the new script resource. Tags are developer-defined key-value
   * pairs. Tagging Amazon Web Services resources is useful for resource management, access
   * management and cost allocation. For more information, see Tagging Amazon Web Services Resources
   * in the Amazon Web Services General Reference. Once the resource is created, you can use
   * TagResource, UntagResource, and ListTagsForResource to add, remove, and view tags. The maximum
   * tag limit may be lower than stated. See the Amazon Web Services General Reference for actual
   * tagging limits.
   */
  tags?: Tag[];
  /**
   * The Node.js version used for execution of your Realtime script. The valid values are 10.x |
   * 24.x. By default, NodeJsVersion is 10.x. This value cannot be updated later. Node.js 10 will
   * reach end of support on September 30, 2026. See more details in the Node.js 10 FAQs. For
   * migration guidance, see Migrating from Node.js 10 to 24.
   */
  nodeJsVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createScriptInputSchema: Schema<CreateScriptInput> = s.object<CreateScriptInput>(
  {
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    storageLocation: s.optional(s.lazy(() => s3LocationSchema)),
    zipFile: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    nodeJsVersion: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      version: "Version",
      storageLocation: "StorageLocation",
      zipFile: "ZipFile",
      tags: "Tags",
      nodeJsVersion: "NodeJsVersion",
    },
  },
  { additionalProperties: s.json() },
);
