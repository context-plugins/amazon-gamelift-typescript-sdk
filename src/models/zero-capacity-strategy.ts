import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strategy Amazon GameLift Servers will use to automatically scale your capacity to and from
 * zero instances in response to game session activity. Game session activity refers to any active
 * running sessions or game session requests. Possible ZeroCapacityStrategy types include: MANUAL --
 * (default value) Amazon GameLift Servers will not update capacity to and from zero on your behalf.
 * SCALE_TO_AND_FROM_ZERO -- Amazon GameLift Servers will automatically scale out MinSize and
 * DesiredInstances from 0 to 1 in response to a game session request, and will scale in MinSize and
 * DesiredInstances to 0 af
 */
export const ZeroCapacityStrategy = {
  Manual: "MANUAL",
  ScaleToAndFromZero: "SCALE_TO_AND_FROM_ZERO",
} as const;
export type ZeroCapacityStrategy =
  | (typeof ZeroCapacityStrategy)[keyof typeof ZeroCapacityStrategy]
  | (string & {});

export const zeroCapacityStrategySchema: EnumSchema<ZeroCapacityStrategy> =
  s.enumOf<ZeroCapacityStrategy>(ZeroCapacityStrategy);
