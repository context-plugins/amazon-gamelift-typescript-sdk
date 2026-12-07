import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerEnvironment = {
  /** The environment variable name. */
  name: string;
  /** The environment variable value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerEnvironmentSchema: Schema<ContainerEnvironment> = s.object<ContainerEnvironment>(
  {
    name: s.string(),
    value: s.string(),
    _keysMap: {
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
