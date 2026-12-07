import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the game server group. Possible statuses include: NEW - Amazon GameLift
 * Servers FleetIQ has validated the CreateGameServerGroup() request. ACTIVATING - Amazon GameLift
 * Servers FleetIQ is setting up a game server group, which includes creating an Auto Scaling group
 * in your Amazon Web Services account. ACTIVE - The game server group has been successfully
 * created. DELETE_SCHEDULED - A request to delete the game server group has been received. DELETING
 * - Amazon GameLift Servers FleetIQ has received a valid DeleteGameServerGroup() request and is
 * processing it. Amazon GameLift
 */
export const StatusGameServerGroup = {
  New: "NEW",
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  DeleteScheduled: "DELETE_SCHEDULED",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Error: "ERROR",
} as const;
export type StatusGameServerGroup =
  | (typeof StatusGameServerGroup)[keyof typeof StatusGameServerGroup]
  | (string & {});

export const statusGameServerGroupSchema: EnumSchema<StatusGameServerGroup> =
  s.enumOf<StatusGameServerGroup>(StatusGameServerGroup);
