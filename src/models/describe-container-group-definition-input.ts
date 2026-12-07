import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeContainerGroupDefinitionInput = {
  /**
   * The unique identifier for the container group definition to retrieve properties for. You can
   * use either the Name or ARN value.
   */
  name: string;
  /** The specific version to retrieve. */
  versionNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContainerGroupDefinitionInputSchema: Schema<DescribeContainerGroupDefinitionInput> =
  s.object<DescribeContainerGroupDefinitionInput>(
    {
      name: s.string(),
      versionNumber: s.optional(s.int()),
      _keysMap: {
        name: "Name",
        versionNumber: "VersionNumber",
      },
    },
    { additionalProperties: s.json() },
  );
