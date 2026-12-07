import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RemoveAttribute = {
  PerInstanceContainerGroupDefinition: "PER_INSTANCE_CONTAINER_GROUP_DEFINITION",
} as const;
export type RemoveAttribute = (typeof RemoveAttribute)[keyof typeof RemoveAttribute] | (string & {});

export const removeAttributeSchema: EnumSchema<RemoveAttribute> = s.enumOf<RemoveAttribute>(RemoveAttribute);
