import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeStatusSchema, type ComputeStatus } from "./compute-status.js";
import { containerAttributeSchema, type ContainerAttribute } from "./container-attribute.js";
import { operatingSystemComputeSchema, type OperatingSystemCompute } from "./operating-system-compute.js";
import { typeComputeSchema, type TypeCompute } from "./type-compute.js";

export type Compute = {
  /** A unique identifier for the fleet that the compute belongs to. */
  fleetId?: string;
  /** The Amazon Resource Name (ARN) of the fleet that the compute belongs to. */
  fleetArn?: string;
  /**
   * A descriptive label for the compute resource. For instances in a managed EC2 fleet, the compute
   * name is the same value as the InstanceId ID.
   */
  computeName?: string;
  /**
   * The ARN that is assigned to a compute resource and uniquely identifies it. ARNs are unique
   * across locations. Instances in managed EC2 fleets are not assigned a Compute ARN.
   */
  computeArn?: string;
  /**
   * The IP address of a compute resource. Amazon GameLift Servers requires a DNS name or IP address
   * for a compute.
   */
  ipAddress?: string;
  /**
   * The DNS name of a compute resource. Amazon GameLift Servers requires a DNS name or IP address
   * for a compute.
   */
  dnsName?: string;
  /**
   * Current status of the compute. A compute must have an ACTIVE status to host game sessions.
   * Valid values include PENDING, ACTIVE, TERMINATING, and IMPAIRED. While the ComputeStatus enum
   * type is valid for Container based servers, the result may also include other non-enumerated
   * string values such as "Active" for fleets which are not Container-based.
   */
  computeStatus?: ComputeStatus;
  /**
   * The name of the custom location you added to the fleet that this compute resource resides in.
   */
  location?: string;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /**
   * The type of operating system on the compute resource. Amazon Linux 2 (AL2) will reach end of
   * support on 6/30/2026. See more details in the Amazon Linux 2 FAQs. For game servers that are
   * hosted on AL2 and use server SDK version 4.x for Amazon GameLift Servers, first update the game
   * server build to server SDK 5.x, and then deploy to AL2023 instances. See Migrate to server SDK
   * version 5.
   */
  operatingSystem?: OperatingSystemCompute;
  /**
   * The Amazon EC2 instance type that the fleet uses. For registered computes in an Amazon GameLift
   * Servers Anywhere fleet, this property is empty.
   */
  type?: TypeCompute;
  /**
   * The Amazon GameLift Servers SDK endpoint connection for a registered compute resource in an
   * Anywhere fleet. The game servers on the compute use this endpoint to connect to the Amazon
   * GameLift Servers service.
   */
  gameLiftServiceSdkEndpoint?: string;
  /** The endpoint of the Amazon GameLift Servers Agent. */
  gameLiftAgentEndpoint?: string;
  /** The InstanceID of the EC2 instance that is hosting the compute. */
  instanceId?: string;
  /** A set of attributes for each container in the compute. */
  containerAttributes?: ContainerAttribute[];
  /** The game server container group definition for the compute. */
  gameServerContainerGroupDefinitionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeSchema: Schema<Compute> = s.object<Compute>(
  {
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    computeName: s.optional(s.string()),
    computeArn: s.optional(s.string()),
    ipAddress: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    computeStatus: s.optional(s.lazy(() => computeStatusSchema)),
    location: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    operatingSystem: s.optional(s.lazy(() => operatingSystemComputeSchema)),
    type: s.optional(s.lazy(() => typeComputeSchema)),
    gameLiftServiceSdkEndpoint: s.optional(s.string()),
    gameLiftAgentEndpoint: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    containerAttributes: s.optional(s.array(s.lazy(() => containerAttributeSchema))),
    gameServerContainerGroupDefinitionArn: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      computeName: "ComputeName",
      computeArn: "ComputeArn",
      ipAddress: "IpAddress",
      dnsName: "DnsName",
      computeStatus: "ComputeStatus",
      location: "Location",
      creationTime: "CreationTime",
      operatingSystem: "OperatingSystem",
      type: "Type",
      gameLiftServiceSdkEndpoint: "GameLiftServiceSdkEndpoint",
      gameLiftAgentEndpoint: "GameLiftAgentEndpoint",
      instanceId: "InstanceId",
      containerAttributes: "ContainerAttributes",
      gameServerContainerGroupDefinitionArn: "GameServerContainerGroupDefinitionArn",
    },
  },
  { additionalProperties: s.json() },
);
