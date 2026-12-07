import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";

export type ContainerDependency = {
  /** A descriptive label for the container definition that this container depends on. */
  containerName: string;
  /**
   * The condition that the dependency container must reach before the dependent container can
   * start. Valid conditions include: START - The dependency container must have started. COMPLETE -
   * The dependency container has run to completion (exits). Use this condition with nonessential
   * containers, such as those that run a script and then exit. The dependency container can't be an
   * essential container. SUCCESS - The dependency container has run to completion and exited with a
   * zero status. The dependency container can't be an essential container. HEALTHY - The dependency
   * container has passed its Docker h
   */
  condition: Condition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerDependencySchema: Schema<ContainerDependency> = s.object<ContainerDependency>(
  {
    containerName: s.string(),
    condition: conditionSchema,
    _keysMap: {
      containerName: "ContainerName",
      condition: "Condition",
    },
  },
  { additionalProperties: s.json() },
);
