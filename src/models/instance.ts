import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatingSystemInstanceSchema, type OperatingSystemInstance } from "./operating-system-instance.js";
import { statusInstanceSchema, type StatusInstance } from "./status-instance.js";
import { typeInstanceSchema, type TypeInstance } from "./type-instance.js";

export type Instance = {
  /** A unique identifier for the fleet that the instance belongs to. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /** A unique identifier for the instance. */
  instanceId?: string;
  /** IP address that is assigned to the instance. */
  ipAddress?: string;
  /**
   * The DNS identifier assigned to the instance that is running the game session. Values have the
   * following format: TLS-enabled fleets: ..amazongamelift.com. Non-TLS-enabled fleets:
   * ec2-.compute.amazonaws.com. (See Amazon EC2 Instance IP Addressing.) When connecting to a game
   * session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.
   */
  dnsName?: string;
  /**
   * Operating system that is running on this EC2 instance. Amazon Linux 2 (AL2) will reach end of
   * support on 6/30/2026. See more details in the Amazon Linux 2 FAQs. For game servers that are
   * hosted on AL2 and use server SDK version 4.x for Amazon GameLift Servers, first update the game
   * server build to server SDK 5.x, and then deploy to AL2023 instances. See Migrate to server SDK
   * version 5.
   */
  operatingSystem?: OperatingSystemInstance;
  /** EC2 instance type that defines the computing resources of this instance. */
  type?: TypeInstance;
  /**
   * Current status of the instance. Possible statuses include the following: PENDING -- The
   * instance is in the process of being created and launching server processes as defined in the
   * fleet's run-time configuration. ACTIVE -- The instance has been successfully created and at
   * least one server process has successfully launched and reported back to Amazon GameLift Servers
   * that it is ready to host a game session. The instance is now considered ready to host game
   * sessions. TERMINATING -- The instance is in the process of shutting down. This may happen to
   * reduce capacity during a scaling down event or
   */
  status?: StatusInstance;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /**
   * The fleet location of the instance, expressed as an Amazon Web Services Region code, such as
   * us-west-2.
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSchema: Schema<Instance> = s.object<Instance>(
  {
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    ipAddress: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    operatingSystem: s.optional(s.lazy(() => operatingSystemInstanceSchema)),
    type: s.optional(s.lazy(() => typeInstanceSchema)),
    status: s.optional(s.lazy(() => statusInstanceSchema)),
    creationTime: s.optional(s.dateTime()),
    location: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      instanceId: "InstanceId",
      ipAddress: "IpAddress",
      dnsName: "DnsName",
      operatingSystem: "OperatingSystem",
      type: "Type",
      status: "Status",
      creationTime: "CreationTime",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
