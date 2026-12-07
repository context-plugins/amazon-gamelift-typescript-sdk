import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessLevelSchema, type AccessLevel } from "./access-level.js";

export type ContainerMountPoint = {
  /** The path to the source file or directory. */
  instancePath: string;
  /** The mount path on the container. If this property isn't set, the instance path is used. */
  containerPath?: string;
  /** The type of access for the container. */
  accessLevel?: AccessLevel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerMountPointSchema: Schema<ContainerMountPoint> = s.object<ContainerMountPoint>(
  {
    instancePath: s.string(),
    containerPath: s.optional(s.string()),
    accessLevel: s.optional(s.lazy(() => accessLevelSchema)),
    _keysMap: {
      instancePath: "InstancePath",
      containerPath: "ContainerPath",
      accessLevel: "AccessLevel",
    },
  },
  { additionalProperties: s.json() },
);
