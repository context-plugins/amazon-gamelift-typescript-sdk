import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstanceAccessInput = {
  /**
   * A unique identifier for the fleet that contains the instance you want to access. You can
   * request access to instances in EC2 fleets with the following statuses: ACTIVATING, ACTIVE, or
   * ERROR. Use either a fleet ID or an ARN value. You can access fleets in ERROR status for a short
   * period of time before Amazon GameLift Servers deletes them.
   */
  fleetId: string;
  /**
   * A unique identifier for the instance you want to access. You can access an instance in any
   * status.
   */
  instanceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceAccessInputSchema: Schema<GetInstanceAccessInput> = s.object<GetInstanceAccessInput>(
  {
    fleetId: s.string(),
    instanceId: s.string(),
    _keysMap: {
      fleetId: "FleetId",
      instanceId: "InstanceId",
    },
  },
  { additionalProperties: s.json() },
);
