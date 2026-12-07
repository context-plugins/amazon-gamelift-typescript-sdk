import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { balancingStrategySchema, type BalancingStrategy } from "./balancing-strategy.js";
import {
  gameServerProtectionPolicySchema,
  type GameServerProtectionPolicy,
} from "./game-server-protection-policy.js";
import { instanceDefinitionSchema, type InstanceDefinition } from "./instance-definition.js";

export type UpdateGameServerGroupInput = {
  /** A unique identifier for the game server group. Use either the name or ARN value. */
  gameServerGroupName: string;
  /**
   * The Amazon Resource Name (ARN) for an IAM role that allows Amazon GameLift Servers to access
   * your Amazon EC2 Auto Scaling groups.
   */
  roleArn?: string;
  /**
   * An updated list of Amazon EC2 instance types to use in the Auto Scaling group. The instance
   * definitions must specify at least two different instance types that are supported by Amazon
   * GameLift Servers FleetIQ. This updated list replaces the entire current list of instance
   * definitions for the game server group. For more information on instance types, see EC2 Instance
   * Types in the Amazon EC2 User Guide. You can optionally specify capacity weighting for each
   * instance type. If no weight value is specified for an instance type, it is set to the default
   * value "1". For more information about capacity
   */
  instanceDefinitions?: InstanceDefinition[];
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
   * Indicates how Amazon GameLift Servers FleetIQ balances the use of Spot Instances and On-Demand
   * Instances in the game server group. Method options include the following: SPOT_ONLY - Only Spot
   * Instances are used in the game server group. If Spot Instances are unavailable or not viable
   * for game hosting, the game server group provides no hosting capacity until Spot Instances can
   * again be used. Until then, no new instances are started, and the existing nonviable Spot
   * Instances are terminated (after current gameplay ends) and are not replaced. SPOT_PREFERRED -
   * (default value) Spot Instances are used
   */
  balancingStrategy?: BalancingStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGameServerGroupInputSchema: Schema<UpdateGameServerGroupInput> =
  s.object<UpdateGameServerGroupInput>(
    {
      gameServerGroupName: s.string(),
      roleArn: s.optional(s.string()),
      instanceDefinitions: s.optional(s.array(s.lazy(() => instanceDefinitionSchema))),
      gameServerProtectionPolicy: s.optional(s.lazy(() => gameServerProtectionPolicySchema)),
      balancingStrategy: s.optional(s.lazy(() => balancingStrategySchema)),
      _keysMap: {
        gameServerGroupName: "GameServerGroupName",
        roleArn: "RoleArn",
        instanceDefinitions: "InstanceDefinitions",
        gameServerProtectionPolicy: "GameServerProtectionPolicy",
        balancingStrategy: "BalancingStrategy",
      },
    },
    { additionalProperties: s.json() },
  );
