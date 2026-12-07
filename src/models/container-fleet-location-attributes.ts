import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  playerGatewayStatusAmazonGameLiftContainerFleetApiSchema,
  type PlayerGatewayStatusAmazonGameLiftContainerFleetApi,
} from "./player-gateway-status-amazon-game-lift-container-fleet-api.js";
import {
  statusContainerFleetLocationAttributesSchema,
  type StatusContainerFleetLocationAttributes,
} from "./status-container-fleet-location-attributes.js";

export type ContainerFleetLocationAttributes = {
  /** A location identifier. */
  location?: string;
  /**
   * The status of fleet activity in the location. PENDING -- A new container fleet has been
   * requested. CREATING -- A new container fleet resource is being created. CREATED -- A new
   * container fleet resource has been created. No fleet instances have been deployed. ACTIVATING --
   * New container fleet instances are being deployed. ACTIVE -- The container fleet has been
   * deployed and is ready to host game sessions. UPDATING -- The container fleet is being updated.
   * A deployment is in progress. EXPIRED -- The container fleet has been expired. The fleet is
   * scaled down to zero instances and cannot host new ga
   */
  status?: StatusContainerFleetLocationAttributes;
  /**
   * The current status of player gateway in this location for this container fleet. Note, even if a
   * container fleet has PlayerGatewayMode configured as ENABLED, player gateway might not be
   * available in a specific location. For more information about locations where player gateway is
   * supported, see Amazon GameLift Servers service locations. Possible values include: ENABLED --
   * Player gateway is available for this container fleet location. DISABLED -- Player gateway is
   * not available for this container fleet location.
   */
  playerGatewayStatus?: PlayerGatewayStatusAmazonGameLiftContainerFleetApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerFleetLocationAttributesSchema: Schema<ContainerFleetLocationAttributes> =
  s.object<ContainerFleetLocationAttributes>(
    {
      location: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusContainerFleetLocationAttributesSchema)),
      playerGatewayStatus: s.optional(s.lazy(() => playerGatewayStatusAmazonGameLiftContainerFleetApiSchema)),
      _keysMap: {
        location: "Location",
        status: "Status",
        playerGatewayStatus: "PlayerGatewayStatus",
      },
    },
    { additionalProperties: s.json() },
  );
