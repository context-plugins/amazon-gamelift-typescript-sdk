import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { zeroCapacityStrategySchema, type ZeroCapacityStrategy } from "./zero-capacity-strategy.js";

export type ManagedCapacityConfiguration = {
  /**
   * The strategy Amazon GameLift Servers will use to automatically scale your capacity to and from
   * zero instances in response to game session activity. Game session activity refers to any active
   * running sessions or game session requests. Possible ZeroCapacityStrategy types include: MANUAL
   * -- (default value) Amazon GameLift Servers will not update capacity to and from zero on your
   * behalf. SCALE_TO_AND_FROM_ZERO -- Amazon GameLift Servers will automatically scale out MinSize
   * and DesiredInstances from 0 to 1 in response to a game session request, and will scale in
   * MinSize and DesiredInstances to 0 af
   */
  zeroCapacityStrategy?: ZeroCapacityStrategy;
  /**
   * Length of time, in minutes, that Amazon GameLift Servers will wait before scaling in your
   * MinSize and DesiredInstances to 0 after a period with no game session activity. Default: 30
   * minutes.
   */
  scaleInAfterInactivityMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedCapacityConfigurationSchema: Schema<ManagedCapacityConfiguration> =
  s.object<ManagedCapacityConfiguration>(
    {
      zeroCapacityStrategy: s.optional(s.lazy(() => zeroCapacityStrategySchema)),
      scaleInAfterInactivityMinutes: s.optional(s.int()),
      _keysMap: {
        zeroCapacityStrategy: "ZeroCapacityStrategy",
        scaleInAfterInactivityMinutes: "ScaleInAfterInactivityMinutes",
      },
    },
    { additionalProperties: s.json() },
  );
