import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerGroupDefinitionAmazonGameLiftOperationsApiSchema,
  type ContainerGroupDefinitionAmazonGameLiftOperationsApi,
} from "./container-group-definition-amazon-game-lift-operations-api.js";

export type ListContainerGroupDefinitionVersionsOutput = {
  /** A result set of container group definitions that match the request. */
  containerGroupDefinitions?: ContainerGroupDefinitionAmazonGameLiftOperationsApi[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContainerGroupDefinitionVersionsOutputSchema: Schema<ListContainerGroupDefinitionVersionsOutput> =
  s.object<ListContainerGroupDefinitionVersionsOutput>(
    {
      containerGroupDefinitions: s.optional(
        s.array(s.lazy(() => containerGroupDefinitionAmazonGameLiftOperationsApiSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        containerGroupDefinitions: "ContainerGroupDefinitions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
