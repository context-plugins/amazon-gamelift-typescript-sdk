import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceCredentialsSchema, type InstanceCredentials } from "./instance-credentials.js";
import {
  operatingSystemInstanceAccessSchema,
  type OperatingSystemInstanceAccess,
} from "./operating-system-instance-access.js";

export type InstanceAccess = {
  /** A unique identifier for the fleet containing the instance to be accessed. */
  fleetId?: string;
  /** A unique identifier for the instance to be accessed. */
  instanceId?: string;
  /** IP address assigned to the instance. */
  ipAddress?: string;
  /** Operating system that is running on the instance. */
  operatingSystem?: OperatingSystemInstanceAccess;
  credentials?: InstanceCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceAccessSchema: Schema<InstanceAccess> = s.object<InstanceAccess>(
  {
    fleetId: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    ipAddress: s.optional(s.string()),
    operatingSystem: s.optional(s.lazy(() => operatingSystemInstanceAccessSchema)),
    credentials: s.optional(s.lazy(() => instanceCredentialsSchema)),
    _keysMap: {
      fleetId: "FleetId",
      instanceId: "InstanceId",
      ipAddress: "IpAddress",
      operatingSystem: "OperatingSystem",
      credentials: "Credentials",
    },
  },
  { additionalProperties: s.json() },
);
