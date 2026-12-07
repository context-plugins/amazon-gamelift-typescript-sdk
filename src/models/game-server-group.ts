import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { balancingStrategySchema, type BalancingStrategy } from "./balancing-strategy.js";
import {
  gameServerProtectionPolicyGameServerGroupSchema,
  type GameServerProtectionPolicyGameServerGroup,
} from "./game-server-protection-policy-game-server-group.js";
import { instanceDefinitionSchema, type InstanceDefinition } from "./instance-definition.js";
import { statusGameServerGroupSchema, type StatusGameServerGroup } from "./status-game-server-group.js";
import { suspendedActionSchema, type SuspendedAction } from "./suspended-action.js";

export type GameServerGroup = {
  /**
   * A developer-defined identifier for the game server group. The name is unique for each Region in
   * each Amazon Web Services account.
   */
  gameServerGroupName?: string;
  /** A generated unique ID for the game server group. */
  gameServerGroupArn?: string;
  /**
   * The Amazon Resource Name (ARN) for an IAM role that allows Amazon GameLift Servers to access
   * your Amazon EC2 Auto Scaling groups.
   */
  roleArn?: string;
  /**
   * The set of Amazon EC2 instance types that Amazon GameLift Servers FleetIQ can use when
   * balancing and automatically scaling instances in the corresponding Auto Scaling group.
   */
  instanceDefinitions?: InstanceDefinition[];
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
   * terminated by Amazon Web Services regardless of protection status.
   */
  gameServerProtectionPolicy?: GameServerProtectionPolicyGameServerGroup;
  /**
   * A generated unique ID for the Amazon EC2 Auto Scaling group that is associated with this game
   * server group.
   */
  autoScalingGroupArn?: string;
  /**
   * The current status of the game server group. Possible statuses include: NEW - Amazon GameLift
   * Servers FleetIQ has validated the CreateGameServerGroup() request. ACTIVATING - Amazon GameLift
   * Servers FleetIQ is setting up a game server group, which includes creating an Auto Scaling
   * group in your Amazon Web Services account. ACTIVE - The game server group has been successfully
   * created. DELETE_SCHEDULED - A request to delete the game server group has been received.
   * DELETING - Amazon GameLift Servers FleetIQ has received a valid DeleteGameServerGroup() request
   * and is processing it. Amazon GameLift
   */
  status?: StatusGameServerGroup;
  /**
   * Additional information about the current game server group status. This information might
   * provide additional insight on groups that are in ERROR status.
   */
  statusReason?: string;
  /**
   * A list of activities that are currently suspended for this game server group. If this property
   * is empty, all activities are occurring.
   */
  suspendedActions?: SuspendedAction[];
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /** A timestamp that indicates when this game server group was last updated. */
  lastUpdatedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameServerGroupSchema: Schema<GameServerGroup> = s.object<GameServerGroup>(
  {
    gameServerGroupName: s.optional(s.string()),
    gameServerGroupArn: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    instanceDefinitions: s.optional(s.array(s.lazy(() => instanceDefinitionSchema))),
    balancingStrategy: s.optional(s.lazy(() => balancingStrategySchema)),
    gameServerProtectionPolicy: s.optional(s.lazy(() => gameServerProtectionPolicyGameServerGroupSchema)),
    autoScalingGroupArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusGameServerGroupSchema)),
    statusReason: s.optional(s.string()),
    suspendedActions: s.optional(s.array(s.lazy(() => suspendedActionSchema))),
    creationTime: s.optional(s.dateTime()),
    lastUpdatedTime: s.optional(s.dateTime()),
    _keysMap: {
      gameServerGroupName: "GameServerGroupName",
      gameServerGroupArn: "GameServerGroupArn",
      roleArn: "RoleArn",
      instanceDefinitions: "InstanceDefinitions",
      balancingStrategy: "BalancingStrategy",
      gameServerProtectionPolicy: "GameServerProtectionPolicy",
      autoScalingGroupArn: "AutoScalingGroupArn",
      status: "Status",
      statusReason: "StatusReason",
      suspendedActions: "SuspendedActions",
      creationTime: "CreationTime",
      lastUpdatedTime: "LastUpdatedTime",
    },
  },
  { additionalProperties: s.json() },
);
