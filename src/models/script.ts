import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type Script = {
  /** A unique identifier for the Realtime script */
  scriptId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers script resource
   * and uniquely identifies it. ARNs are unique across all Regions. In a GameLift script ARN, the
   * resource ID matches the ScriptId value.
   */
  scriptArn?: string;
  /**
   * A descriptive label that is associated with a script. Script names do not need to be unique.
   */
  name?: string;
  /**
   * Version information that is associated with a build or script. Version strings do not need to
   * be unique.
   */
  version?: string;
  /**
   * The file size of the uploaded Realtime script, expressed in bytes. When files are uploaded from
   * an S3 location, this value remains at "0".
   */
  sizeOnDisk?: number;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  storageLocation?: S3Location;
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

export const scriptSchema: Schema<Script> = s.object<Script>(
  {
    scriptId: s.optional(s.string()),
    scriptArn: s.optional(s.string()),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    sizeOnDisk: s.optional(s.int()),
    creationTime: s.optional(s.dateTime()),
    storageLocation: s.optional(s.lazy(() => s3LocationSchema)),
    nodeJsVersion: s.optional(s.string()),
    _keysMap: {
      scriptId: "ScriptId",
      scriptArn: "ScriptArn",
      name: "Name",
      version: "Version",
      sizeOnDisk: "SizeOnDisk",
      creationTime: "CreationTime",
      storageLocation: "StorageLocation",
      nodeJsVersion: "NodeJsVersion",
    },
  },
  { additionalProperties: s.json() },
);
