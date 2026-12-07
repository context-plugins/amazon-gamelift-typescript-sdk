import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerGroupDefinitionSchema,
  type ContainerGroupDefinition,
} from "./container-group-definition.js";

export type CreateContainerGroupDefinitionOutput = {
  containerGroupDefinition?: ContainerGroupDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContainerGroupDefinitionOutputSchema: Schema<CreateContainerGroupDefinitionOutput> =
  s.object<CreateContainerGroupDefinitionOutput>(
    {
      containerGroupDefinition: s.optional(s.lazy(() => containerGroupDefinitionSchema)),
      _keysMap: {
        containerGroupDefinition: "ContainerGroupDefinition",
      },
    },
    { additionalProperties: s.json() },
  );
