import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerGroupTypeListContainerGroupDefinitionsInputSchema,
  type ContainerGroupTypeListContainerGroupDefinitionsInput,
} from "./container-group-type-list-container-group-definitions-input.js";

export type ListContainerGroupDefinitionsInput = {
  /**
   * The type of container group to retrieve. Container group type determines how Amazon GameLift
   * Servers deploys the container group on each fleet instance.
   */
  containerGroupType?: ContainerGroupTypeListContainerGroupDefinitionsInput;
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

export const listContainerGroupDefinitionsInputSchema: Schema<ListContainerGroupDefinitionsInput> =
  s.object<ListContainerGroupDefinitionsInput>(
    {
      containerGroupType: s.optional(
        s.lazy(() => containerGroupTypeListContainerGroupDefinitionsInputSchema),
      ),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        containerGroupType: "ContainerGroupType",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
