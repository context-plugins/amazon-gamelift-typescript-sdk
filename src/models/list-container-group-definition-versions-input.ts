import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListContainerGroupDefinitionVersionsInput = {
  /**
   * The unique identifier for the container group definition to retrieve properties for. You can
   * use either the Name or ARN value.
   */
  name: string;
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages.
   */
  limit?: number;
  /**
   * A token that indicates the start of the next sequential page of results. Use the token that is
   * returned with a previous call to this operation. To start at the beginning of the result set,
   * do not specify a value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContainerGroupDefinitionVersionsInputSchema: Schema<ListContainerGroupDefinitionVersionsInput> =
  s.object<ListContainerGroupDefinitionVersionsInput>(
    {
      name: s.string(),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
