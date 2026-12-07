import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListContainerFleetsInput = {
  /**
   * The container group definition to filter the list on. Use this parameter to retrieve only those
   * fleets that use the specified container group definition. You can specify the container group
   * definition's name to get fleets with the latest versions. Alternatively, provide an ARN value
   * to get fleets with a specific version number.
   */
  containerGroupDefinitionName?: string;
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

export const listContainerFleetsInputSchema: Schema<ListContainerFleetsInput> =
  s.object<ListContainerFleetsInput>(
    {
      containerGroupDefinitionName: s.optional(s.string()),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        containerGroupDefinitionName: "ContainerGroupDefinitionName",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
