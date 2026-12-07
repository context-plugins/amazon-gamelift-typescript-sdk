import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";

export type UpdateFleetPortSettingsInput = {
  /**
   * A unique identifier for the fleet to update port settings for. You can use either the fleet ID
   * or ARN value.
   */
  fleetId: string;
  /** A collection of port settings to be added to the fleet resource. */
  inboundPermissionAuthorizations?: IpPermission[];
  /** A collection of port settings to be removed from the fleet resource. */
  inboundPermissionRevocations?: IpPermission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFleetPortSettingsInputSchema: Schema<UpdateFleetPortSettingsInput> =
  s.object<UpdateFleetPortSettingsInput>(
    {
      fleetId: s.string(),
      inboundPermissionAuthorizations: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      inboundPermissionRevocations: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      _keysMap: {
        fleetId: "FleetId",
        inboundPermissionAuthorizations: "InboundPermissionAuthorizations",
        inboundPermissionRevocations: "InboundPermissionRevocations",
      },
    },
    { additionalProperties: s.json() },
  );
