import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StoppedAction = {
  AutoScaling: "AUTO_SCALING",
} as const;
export type StoppedAction = (typeof StoppedAction)[keyof typeof StoppedAction] | (string & {});

export const stoppedActionSchema: EnumSchema<StoppedAction> = s.enumOf<StoppedAction>(StoppedAction);
