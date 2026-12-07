import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of fleet activity in the location. PENDING -- A new container fleet has been
 * requested. CREATING -- A new container fleet resource is being created. CREATED -- A new
 * container fleet resource has been created. No fleet instances have been deployed. ACTIVATING --
 * New container fleet instances are being deployed. ACTIVE -- The container fleet has been deployed
 * and is ready to host game sessions. UPDATING -- The container fleet is being updated. A
 * deployment is in progress. EXPIRED -- The container fleet has been expired. The fleet is scaled
 * down to zero instances and cannot host new ga
 */
export const StatusContainerFleetLocationAttributes = {
  Pending: "PENDING",
  Creating: "CREATING",
  Created: "CREATED",
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Expired: "EXPIRED",
} as const;
export type StatusContainerFleetLocationAttributes =
  | (typeof StatusContainerFleetLocationAttributes)[keyof typeof StatusContainerFleetLocationAttributes]
  | (string & {});

export const statusContainerFleetLocationAttributesSchema: EnumSchema<StatusContainerFleetLocationAttributes> =
  s.enumOf<StatusContainerFleetLocationAttributes>(StatusContainerFleetLocationAttributes);
