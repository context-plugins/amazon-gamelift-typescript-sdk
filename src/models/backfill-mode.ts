import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method used to backfill game sessions that are created with this matchmaking configuration.
 * Specify MANUAL when your game manages backfill requests manually or does not use the match
 * backfill feature. Specify AUTOMATIC to have Amazon GameLift Servers create a backfill request
 * whenever a game session has one or more open slots. Learn more about manual and automatic
 * backfill in Backfill Existing Games with FlexMatch. Automatic backfill is not available when
 * FlexMatchMode is set to STANDALONE.
 */
export const BackfillMode = {
  Automatic: "AUTOMATIC",
  Manual: "MANUAL",
} as const;
export type BackfillMode = (typeof BackfillMode)[keyof typeof BackfillMode] | (string & {});

export const backfillModeSchema: EnumSchema<BackfillMode> = s.enumOf<BackfillMode>(BackfillMode);
