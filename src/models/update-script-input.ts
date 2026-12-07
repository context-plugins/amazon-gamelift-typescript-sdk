import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type UpdateScriptInput = {
  /**
   * A unique identifier for the Realtime script to update. You can use either the script ID or ARN
   * value.
   */
  scriptId: string;
  /**
   * A descriptive label that is associated with a script. Script names do not need to be unique.
   */
  name?: string;
  /**
   * Version information that is associated with a build or script. Version strings do not need to
   * be unique.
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateScriptInputSchema: Schema<UpdateScriptInput> = s.object<UpdateScriptInput>(
  {
    scriptId: s.string(),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    storageLocation: s.optional(s.lazy(() => s3LocationSchema)),
    zipFile: s.optional(s.string()),
    _keysMap: {
      scriptId: "ScriptId",
      name: "Name",
      version: "Version",
      storageLocation: "StorageLocation",
      zipFile: "ZipFile",
    },
  },
  { additionalProperties: s.json() },
);
