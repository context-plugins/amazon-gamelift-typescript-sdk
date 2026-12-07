import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";
import {
  updateStatusDescribeFleetPortSettingsOutputSchema,
  type UpdateStatusDescribeFleetPortSettingsOutput,
} from "./update-status-describe-fleet-port-settings-output.js";

export type DescribeFleetPortSettingsOutput = {
  /** A unique identifier for the fleet that was requested. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /** The port settings for the requested fleet ID. */
  inboundPermissions?: IpPermission[];
  /**
   * The current status of updates to the fleet's port settings in the requested fleet location. A
   * status of PENDING_UPDATE indicates that an update was requested for the fleet but has not yet
   * been completed for the location.
   */
  updateStatus?: UpdateStatusDescribeFleetPortSettingsOutput;
  /**
   * The requested fleet location, expressed as an Amazon Web Services Region code, such as
   * us-west-2.
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetPortSettingsOutputSchema: Schema<DescribeFleetPortSettingsOutput> =
  s.object<DescribeFleetPortSettingsOutput>(
    {
      fleetId: s.optional(s.string()),
      fleetArn: s.optional(s.string()),
      inboundPermissions: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      updateStatus: s.optional(s.lazy(() => updateStatusDescribeFleetPortSettingsOutputSchema)),
      location: s.optional(s.string()),
      _keysMap: {
        fleetId: "FleetId",
        fleetArn: "FleetArn",
        inboundPermissions: "InboundPermissions",
        updateStatus: "UpdateStatus",
        location: "Location",
      },
    },
    { additionalProperties: s.json() },
  );
