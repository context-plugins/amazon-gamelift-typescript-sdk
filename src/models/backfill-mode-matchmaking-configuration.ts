import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method used to backfill game sessions created with this matchmaking configuration. MANUAL
 * indicates that the game makes backfill requests or does not use the match backfill feature.
 * AUTOMATIC indicates that GameLift creates backfill requests whenever a game session has one or
 * more open slots. Learn more about manual and automatic backfill in Backfill existing games with
 * FlexMatch. Automatic backfill is not available when FlexMatchMode is set to STANDALONE.
 */
export const BackfillModeMatchmakingConfiguration = {
  Automatic: "AUTOMATIC",
  Manual: "MANUAL",
} as const;
export type BackfillModeMatchmakingConfiguration =
  | (typeof BackfillModeMatchmakingConfiguration)[keyof typeof BackfillModeMatchmakingConfiguration]
  | (string & {});

export const backfillModeMatchmakingConfigurationSchema: EnumSchema<BackfillModeMatchmakingConfiguration> =
  s.enumOf<BackfillModeMatchmakingConfiguration>(BackfillModeMatchmakingConfiguration);
