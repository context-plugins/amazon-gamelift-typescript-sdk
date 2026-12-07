import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Build status to filter results by. To retrieve all builds, leave this parameter empty. Possible
 * build statuses include the following: INITIALIZED -- A new build has been defined, but no files
 * have been uploaded. You cannot create fleets for builds that are in this status. When a build is
 * successfully created, the build status is set to this value. READY -- The game build has been
 * successfully uploaded. You can now create new fleets for this build. FAILED -- The game build
 * upload failed. You cannot create new fleets for this build.
 */
export const StatusListBuildsInput = {
  Initialized: "INITIALIZED",
  Ready: "READY",
  Failed: "FAILED",
} as const;
export type StatusListBuildsInput =
  | (typeof StatusListBuildsInput)[keyof typeof StatusListBuildsInput]
  | (string & {});

export const statusListBuildsInputSchema: EnumSchema<StatusListBuildsInput> =
  s.enumOf<StatusListBuildsInput>(StatusListBuildsInput);
