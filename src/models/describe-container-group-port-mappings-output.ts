import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerGroupPortMappingSchema,
  type ContainerGroupPortMapping,
} from "./container-group-port-mapping.js";
import {
  containerGroupTypeDescribeContainerGroupPortMappingsOutputSchema,
  type ContainerGroupTypeDescribeContainerGroupPortMappingsOutput,
} from "./container-group-type-describe-container-group-port-mappings-output.js";

export type DescribeContainerGroupPortMappingsOutput = {
  /** A unique identifier for the container fleet. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912. In a GameLift fleet ARN,
   * the resource ID matches the FleetId value.
   */
  fleetArn?: string;
  /**
   * The location of the fleet instance, expressed as an Amazon Web Services Region code, such as
   * us-west-2.
   */
  location?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to the container group definition. The ARN
   * value also identifies the specific container group definition version in use.
   */
  containerGroupDefinitionArn?: string;
  /**
   * The type of container group that was specified in the request. Valid values are GAME_SERVER or
   * PER_INSTANCE.
   */
  containerGroupType?: ContainerGroupTypeDescribeContainerGroupPortMappingsOutput;
  /**
   * A unique identifier for the compute resource running the game server container group. Returned
   * when ContainerGroupType is GAME_SERVER.
   */
  computeName?: string;
  /**
   * A unique identifier for the fleet instance. For GAME_SERVER requests, this is the instance
   * running the specified compute. For PER_INSTANCE requests, this is the instance specified in the
   * request.
   */
  instanceId?: string;
  /**
   * A list of ContainerGroupPortMapping objects that describe the port mappings for each container
   * in the container group.
   */
  containerGroupPortMappings?: ContainerGroupPortMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContainerGroupPortMappingsOutputSchema: Schema<DescribeContainerGroupPortMappingsOutput> =
  s.object<DescribeContainerGroupPortMappingsOutput>(
    {
      fleetId: s.optional(s.string()),
      fleetArn: s.optional(s.string()),
      location: s.optional(s.string()),
      containerGroupDefinitionArn: s.optional(s.string()),
      containerGroupType: s.optional(
        s.lazy(() => containerGroupTypeDescribeContainerGroupPortMappingsOutputSchema),
      ),
      computeName: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      containerGroupPortMappings: s.optional(s.array(s.lazy(() => containerGroupPortMappingSchema))),
      _keysMap: {
        fleetId: "FleetId",
        fleetArn: "FleetArn",
        location: "Location",
        containerGroupDefinitionArn: "ContainerGroupDefinitionArn",
        containerGroupType: "ContainerGroupType",
        computeName: "ComputeName",
        instanceId: "InstanceId",
        containerGroupPortMappings: "ContainerGroupPortMappings",
      },
    },
    { additionalProperties: s.json() },
  );
