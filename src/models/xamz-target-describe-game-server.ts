import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGameServer = {
  GameLiftDescribeGameServer: "GameLift.DescribeGameServer",
} as const;
export type XAmzTargetDescribeGameServer =
  | (typeof XAmzTargetDescribeGameServer)[keyof typeof XAmzTargetDescribeGameServer]
  | (string & {});

export const xAmzTargetDescribeGameServerSchema: EnumSchema<XAmzTargetDescribeGameServer> =
  s.enumOf<XAmzTargetDescribeGameServer>(XAmzTargetDescribeGameServer);
