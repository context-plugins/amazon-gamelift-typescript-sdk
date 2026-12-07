import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusListBuildsInputSchema, type StatusListBuildsInput } from "./status-list-builds-input.js";

export type ListBuildsInput = {
  /**
   * Build status to filter results by. To retrieve all builds, leave this parameter empty. Possible
   * build statuses include the following: INITIALIZED -- A new build has been defined, but no files
   * have been uploaded. You cannot create fleets for builds that are in this status. When a build
   * is successfully created, the build status is set to this value. READY -- The game build has
   * been successfully uploaded. You can now create new fleets for this build. FAILED -- The game
   * build upload failed. You cannot create new fleets for this build.
   */
  status?: StatusListBuildsInput;
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages.
   */
  limit?: number;
  /**
   * A token that indicates the start of the next sequential page of results. Use the token that is
   * returned with a previous call to this operation. To start at the beginning of the result set,
   * do not specify a value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBuildsInputSchema: Schema<ListBuildsInput> = s.object<ListBuildsInput>(
  {
    status: s.optional(s.lazy(() => statusListBuildsInputSchema)),
    limit: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      status: "Status",
      limit: "Limit",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
