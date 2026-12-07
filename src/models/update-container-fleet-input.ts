import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionPortRangeSchema, type ConnectionPortRange } from "./connection-port-range.js";
import { deploymentConfigurationSchema, type DeploymentConfiguration } from "./deployment-configuration.js";
import {
  gameSessionCreationLimitPolicySchema,
  type GameSessionCreationLimitPolicy,
} from "./game-session-creation-limit-policy.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";
import {
  newGameSessionProtectionPolicyUpdateContainerFleetInputSchema,
  type NewGameSessionProtectionPolicyUpdateContainerFleetInput,
} from "./new-game-session-protection-policy-update-container-fleet-input.js";
import { removeAttributeSchema, type RemoveAttribute } from "./remove-attribute.js";

export type UpdateContainerFleetInput = {
  /**
   * A unique identifier for the container fleet to update. You can use either the fleet ID or ARN
   * value.
   */
  fleetId: string;
  /**
   * The name or ARN value of a new game server container group definition to deploy on the fleet.
   * If you're updating the fleet to a specific version of a container group definition, use the ARN
   * value and include the version number. If you're updating the fleet to the latest version of a
   * container group definition, you can use the name value. You can't remove a fleet's game server
   * container group definition, you can only update or replace it with another definition. Update a
   * container group definition by calling UpdateContainerGroupDefinition. This operation creates a
   * ContainerGroupDefinition resou
   */
  gameServerContainerGroupDefinitionName?: string;
  /**
   * The name or ARN value of a new per-instance container group definition to deploy on the fleet.
   * If you're updating the fleet to a specific version of a container group definition, use the ARN
   * value and include the version number. If you're updating the fleet to the latest version of a
   * container group definition, you can use the name value. Update a container group definition by
   * calling UpdateContainerGroupDefinition. This operation creates a ContainerGroupDefinition
   * resource with an incremented version. To remove a fleet's per-instance container group
   * definition, leave this parameter empty and
   */
  perInstanceContainerGroupDefinitionName?: string;
  /**
   * The number of times to replicate the game server container group on each fleet instance. By
   * default, Amazon GameLift Servers calculates the maximum number of game server container groups
   * that can fit on each instance. You can remove this property value to use the calculated value,
   * or set it manually. If you set this number manually, Amazon GameLift Servers uses your value as
   * long as it's less than the calculated maximum.
   */
  gameServerContainerGroupsPerInstance?: number;
  instanceConnectionPortRange?: ConnectionPortRange;
  /**
   * A set of ports to add to the container fleet's inbound permissions. The port range must not
   * overlap with the Amazon GameLift Servers reserved port range 4092-4191. This range is reserved
   * for internal Amazon GameLift Servers services.
   */
  instanceInboundPermissionAuthorizations?: IpPermission[];
  /** A set of ports to remove from the container fleet's inbound permissions. */
  instanceInboundPermissionRevocations?: IpPermission[];
  deploymentConfiguration?: DeploymentConfiguration;
  /** A meaningful description of the container fleet. */
  description?: string;
  /** The name of an Amazon Web Services CloudWatch metric group to add this fleet to. */
  metricGroups?: string[];
  /**
   * The game session protection policy to apply to all new game sessions that are started in this
   * fleet. Game sessions that already exist are not affected.
   */
  newGameSessionProtectionPolicy?: NewGameSessionProtectionPolicyUpdateContainerFleetInput;
  gameSessionCreationLimitPolicy?: GameSessionCreationLimitPolicy;
  logConfiguration?: LogConfiguration;
  /**
   * If set, this update removes a fleet's per-instance container group definition. You can't remove
   * a fleet's game server container group definition.
   */
  removeAttributes?: RemoveAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContainerFleetInputSchema: Schema<UpdateContainerFleetInput> =
  s.object<UpdateContainerFleetInput>(
    {
      fleetId: s.string(),
      gameServerContainerGroupDefinitionName: s.optional(s.string()),
      perInstanceContainerGroupDefinitionName: s.optional(s.string()),
      gameServerContainerGroupsPerInstance: s.optional(s.int()),
      instanceConnectionPortRange: s.optional(s.lazy(() => connectionPortRangeSchema)),
      instanceInboundPermissionAuthorizations: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      instanceInboundPermissionRevocations: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      deploymentConfiguration: s.optional(s.lazy(() => deploymentConfigurationSchema)),
      description: s.optional(s.string()),
      metricGroups: s.optional(s.array(s.string())),
      newGameSessionProtectionPolicy: s.optional(
        s.lazy(() => newGameSessionProtectionPolicyUpdateContainerFleetInputSchema),
      ),
      gameSessionCreationLimitPolicy: s.optional(s.lazy(() => gameSessionCreationLimitPolicySchema)),
      logConfiguration: s.optional(s.lazy(() => logConfigurationSchema)),
      removeAttributes: s.optional(s.array(s.lazy(() => removeAttributeSchema))),
      _keysMap: {
        fleetId: "FleetId",
        gameServerContainerGroupDefinitionName: "GameServerContainerGroupDefinitionName",
        perInstanceContainerGroupDefinitionName: "PerInstanceContainerGroupDefinitionName",
        gameServerContainerGroupsPerInstance: "GameServerContainerGroupsPerInstance",
        instanceConnectionPortRange: "InstanceConnectionPortRange",
        instanceInboundPermissionAuthorizations: "InstanceInboundPermissionAuthorizations",
        instanceInboundPermissionRevocations: "InstanceInboundPermissionRevocations",
        deploymentConfiguration: "DeploymentConfiguration",
        description: "Description",
        metricGroups: "MetricGroups",
        newGameSessionProtectionPolicy: "NewGameSessionProtectionPolicy",
        gameSessionCreationLimitPolicy: "GameSessionCreationLimitPolicy",
        logConfiguration: "LogConfiguration",
        removeAttributes: "RemoveAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
