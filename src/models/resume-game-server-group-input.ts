import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resumeActionSchema, type ResumeAction } from "./resume-action.js";

export type ResumeGameServerGroupInput = {
  /** A unique identifier for the game server group. Use either the name or ARN value. */
  gameServerGroupName: string;
  /** The activity to resume for this game server group. */
  resumeActions: ResumeAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resumeGameServerGroupInputSchema: Schema<ResumeGameServerGroupInput> =
  s.object<ResumeGameServerGroupInput>(
    {
      gameServerGroupName: s.string(),
      resumeActions: s.array(s.lazy(() => resumeActionSchema)),
      _keysMap: {
        gameServerGroupName: "GameServerGroupName",
        resumeActions: "ResumeActions",
      },
    },
    { additionalProperties: s.json() },
  );
