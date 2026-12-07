import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playerGatewayStatusSchema, type PlayerGatewayStatus } from "./player-gateway-status.js";
import { statusLocationStateSchema, type StatusLocationState } from "./status-location-state.js";

export type LocationState = {
  /** The fleet location, expressed as an Amazon Web Services Region code such as us-west-2. */
  location?: string;
  /** The life-cycle status of a fleet location. */
  status?: StatusLocationState;
  /**
   * The current status of player gateway in this location for this fleet. Note, even if a fleet has
   * PlayerGatewayMode configured as ENABLED, player gateway might not be available in a specific
   * location. For more information about locations where player gateway is supported, see Amazon
   * GameLift Servers service locations. Possible values include: ENABLED -- Player gateway is
   * available for this fleet location. DISABLED -- Player gateway is not available for this fleet
   * location.
   */
  playerGatewayStatus?: PlayerGatewayStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationStateSchema: Schema<LocationState> = s.object<LocationState>(
  {
    location: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusLocationStateSchema)),
    playerGatewayStatus: s.optional(s.lazy(() => playerGatewayStatusSchema)),
    _keysMap: {
      location: "Location",
      status: "Status",
      playerGatewayStatus: "PlayerGatewayStatus",
    },
  },
  { additionalProperties: s.json() },
);
