import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerGroupDefinitionSchema,
  type ContainerGroupDefinition,
} from "./container-group-definition.js";

export type ListContainerGroupDefinitionsOutput = {
  /** A result set of container group definitions that match the request. */
  containerGroupDefinitions?: ContainerGroupDefinition[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContainerGroupDefinitionsOutputSchema: Schema<ListContainerGroupDefinitionsOutput> =
  s.object<ListContainerGroupDefinitionsOutput>(
    {
      containerGroupDefinitions: s.optional(s.array(s.lazy(() => containerGroupDefinitionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        containerGroupDefinitions: "ContainerGroupDefinitions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
