import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteContainerGroupDefinitionInput = {
  /**
   * The unique identifier for the container group definition to delete. You can use either the Name
   * or ARN value.
   */
  name: string;
  /** The specific version to delete. */
  versionNumber?: number;
  /** The number of most recent versions to keep while deleting all older versions. */
  versionCountToRetain?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteContainerGroupDefinitionInputSchema: Schema<DeleteContainerGroupDefinitionInput> =
  s.object<DeleteContainerGroupDefinitionInput>(
    {
      name: s.string(),
      versionNumber: s.optional(s.int()),
      versionCountToRetain: s.optional(s.int()),
      _keysMap: {
        name: "Name",
        versionNumber: "VersionNumber",
        versionCountToRetain: "VersionCountToRetain",
      },
    },
    { additionalProperties: s.json() },
  );
