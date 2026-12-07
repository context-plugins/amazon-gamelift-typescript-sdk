import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { balancingStrategySchema, type BalancingStrategy } from "./balancing-strategy.js";
import {
  gameServerGroupAutoScalingPolicySchema,
  type GameServerGroupAutoScalingPolicy,
} from "./game-server-group-auto-scaling-policy.js";
import {
  gameServerProtectionPolicySchema,
  type GameServerProtectionPolicy,
} from "./game-server-protection-policy.js";
import { instanceDefinitionSchema, type InstanceDefinition } from "./instance-definition.js";
import {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./launch-template-specification.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateGameServerGroupInput = {
  /**
   * An identifier for the new game server group. This value is used to generate unique ARN
   * identifiers for the Amazon EC2 Auto Scaling group and the Amazon GameLift Servers FleetIQ game
   * server group. The name must be unique per Region per Amazon Web Services account.
   */
  gameServerGroupName: string;
  /**
   * The Amazon Resource Name (ARN) for an IAM role that allows Amazon GameLift Servers to access
   * your Amazon EC2 Auto Scaling groups.
   */
  roleArn: string;
  /**
   * The minimum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic
   * scaling events, Amazon GameLift Servers FleetIQ and Amazon EC2 do not scale down the group
   * below this minimum. In production, this value should be set to at least 1. After the Auto
   * Scaling group is created, update this value directly in the Auto Scaling group using the Amazon
   * Web Services console or APIs.
   */
  minSize: number;
  /**
   * The maximum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic
   * scaling events, Amazon GameLift Servers FleetIQ and EC2 do not scale up the group above this
   * maximum. After the Auto Scaling group is created, update this value directly in the Auto
   * Scaling group using the Amazon Web Services console or APIs.
   */
  maxSize: number;
  launchTemplate: LaunchTemplateSpecification;
  /**
   * The Amazon EC2 instance types and sizes to use in the Auto Scaling group. The instance
   * definitions must specify at least two different instance types that are supported by Amazon
   * GameLift Servers FleetIQ. For more information on instance types, see EC2 Instance Types in the
   * Amazon Elastic Compute Cloud User Guide. You can optionally specify capacity weighting for each
   * instance type. If no weight value is specified for an instance type, it is set to the default
   * value "1". For more information about capacity weighting, see Instance Weighting for Amazon EC2
   * Auto Scaling in the Amazon EC2 Auto Sca
   */
  instanceDefinitions: InstanceDefinition[];
  autoScalingPolicy?: GameServerGroupAutoScalingPolicy;
  /**
   * Indicates how Amazon GameLift Servers FleetIQ balances the use of Spot Instances and On-Demand
   * Instances in the game server group. Method options include the following: SPOT_ONLY - Only Spot
   * Instances are used in the game server group. If Spot Instances are unavailable or not viable
   * for game hosting, the game server group provides no hosting capacity until Spot Instances can
   * again be used. Until then, no new instances are started, and the existing nonviable Spot
   * Instances are terminated (after current gameplay ends) and are not replaced. SPOT_PREFERRED -
   * (default value) Spot Instances are used
   */
  balancingStrategy?: BalancingStrategy;
  /**
   * A flag that indicates whether instances in the game server group are protected from early
   * termination. Unprotected instances that have active game servers running might be terminated
   * during a scale-down event, causing players to be dropped from the game. Protected instances
   * cannot be terminated while there are active game servers running except in the event of a
   * forced game server group deletion. An exception to this is with Spot Instances, which can be
   * terminated by Amazon Web Services regardless of protection status. This property is set to
   * NO_PROTECTION by default.
   */
  gameServerProtectionPolicy?: GameServerProtectionPolicy;
  /**
   * A list of virtual private cloud (VPC) subnets to use with instances in the game server group.
   * By default, all Amazon GameLift Servers FleetIQ-supported Availability Zones are used. You can
   * use this parameter to specify VPCs that you've set up. This property cannot be updated after
   * the game server group is created, and the corresponding Auto Scaling group will always use the
   * property value that is set with this request, even if the Auto Scaling group is updated
   * directly.
   */
  vpcSubnets?: string[];
  /**
   * A list of labels to assign to the new game server group resource. Tags are developer-defined
   * key-value pairs. Tagging Amazon Web Services resources is useful for resource management,
   * access management, and cost allocation. For more information, see Tagging Amazon Web Services
   * Resources in the Amazon Web Services General Reference.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGameServerGroupInputSchema: Schema<CreateGameServerGroupInput> =
  s.object<CreateGameServerGroupInput>(
    {
      gameServerGroupName: s.string(),
      roleArn: s.string(),
      minSize: s.int(),
      maxSize: s.int(),
      launchTemplate: launchTemplateSpecificationSchema,
      instanceDefinitions: s.array(s.lazy(() => instanceDefinitionSchema)),
      autoScalingPolicy: s.optional(s.lazy(() => gameServerGroupAutoScalingPolicySchema)),
      balancingStrategy: s.optional(s.lazy(() => balancingStrategySchema)),
      gameServerProtectionPolicy: s.optional(s.lazy(() => gameServerProtectionPolicySchema)),
      vpcSubnets: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        gameServerGroupName: "GameServerGroupName",
        roleArn: "RoleArn",
        minSize: "MinSize",
        maxSize: "MaxSize",
        launchTemplate: "LaunchTemplate",
        instanceDefinitions: "InstanceDefinitions",
        autoScalingPolicy: "AutoScalingPolicy",
        balancingStrategy: "BalancingStrategy",
        gameServerProtectionPolicy: "GameServerProtectionPolicy",
        vpcSubnets: "VpcSubnets",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
