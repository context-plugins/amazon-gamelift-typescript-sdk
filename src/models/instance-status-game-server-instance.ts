import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current status of the game server instance */
export const InstanceStatusGameServerInstance = {
  Active: "ACTIVE",
  Draining: "DRAINING",
  SpotTerminating: "SPOT_TERMINATING",
} as const;
export type InstanceStatusGameServerInstance =
  | (typeof InstanceStatusGameServerInstance)[keyof typeof InstanceStatusGameServerInstance]
  | (string & {});

export const instanceStatusGameServerInstanceSchema: EnumSchema<InstanceStatusGameServerInstance> =
  s.enumOf<InstanceStatusGameServerInstance>(InstanceStatusGameServerInstance);
