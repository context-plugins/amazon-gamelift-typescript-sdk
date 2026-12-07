import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SuspendedAction = {
  ReplaceInstanceTypes: "REPLACE_INSTANCE_TYPES",
} as const;
export type SuspendedAction = (typeof SuspendedAction)[keyof typeof SuspendedAction] | (string & {});

export const suspendedActionSchema: EnumSchema<SuspendedAction> = s.enumOf<SuspendedAction>(SuspendedAction);
