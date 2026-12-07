import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SuspendAction = {
  ReplaceInstanceTypes: "REPLACE_INSTANCE_TYPES",
} as const;
export type SuspendAction = (typeof SuspendAction)[keyof typeof SuspendAction] | (string & {});

export const suspendActionSchema: EnumSchema<SuspendAction> = s.enumOf<SuspendAction>(SuspendAction);
