import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method that is used to backfill game sessions created with this matchmaking configuration.
 * Specify MANUAL when your game manages backfill requests manually or does not use the match
 * backfill feature. Specify AUTOMATIC to have GameLift create a match backfill request whenever a
 * game session has one or more open slots. Learn more about manual and automatic backfill in
 * Backfill Existing Games with FlexMatch. Automatic backfill is not available when FlexMatchMode is
 * set to STANDALONE.
 */
export const BackfillModeUpdateMatchmakingConfigurationInput = {
  Automatic: "AUTOMATIC",
  Manual: "MANUAL",
} as const;
export type BackfillModeUpdateMatchmakingConfigurationInput =
  | (typeof BackfillModeUpdateMatchmakingConfigurationInput)[keyof typeof BackfillModeUpdateMatchmakingConfigurationInput]
  | (string & {});

export const backfillModeUpdateMatchmakingConfigurationInputSchema: EnumSchema<BackfillModeUpdateMatchmakingConfigurationInput> =
  s.enumOf<BackfillModeUpdateMatchmakingConfigurationInput>(BackfillModeUpdateMatchmakingConfigurationInput);
