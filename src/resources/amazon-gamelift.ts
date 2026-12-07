import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  gameliftstreamsListTagsForResourceResponseSchema,
  type GameliftstreamsListTagsForResourceResponse,
} from "../models/gameliftstreams-list-tags-for-resource-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetClaimGameServerSchema,
  type XAmzTargetClaimGameServer,
} from "../models/xamz-target-claim-game-server.js";
import {
  xAmzTargetCreateAliasSchema,
  type XAmzTargetCreateAlias,
} from "../models/xamz-target-create-alias.js";
import {
  xAmzTargetCreateBuildSchema,
  type XAmzTargetCreateBuild,
} from "../models/xamz-target-create-build.js";
import {
  xAmzTargetCreateFleetLocationsSchema,
  type XAmzTargetCreateFleetLocations,
} from "../models/xamz-target-create-fleet-locations.js";
import {
  xAmzTargetCreateFleetSchema,
  type XAmzTargetCreateFleet,
} from "../models/xamz-target-create-fleet.js";
import {
  xAmzTargetCreateGameServerGroupSchema,
  type XAmzTargetCreateGameServerGroup,
} from "../models/xamz-target-create-game-server-group.js";
import {
  xAmzTargetCreateGameSessionQueueSchema,
  type XAmzTargetCreateGameSessionQueue,
} from "../models/xamz-target-create-game-session-queue.js";
import {
  xAmzTargetCreateGameSessionSchema,
  type XAmzTargetCreateGameSession,
} from "../models/xamz-target-create-game-session.js";
import {
  xAmzTargetCreateLocationSchema,
  type XAmzTargetCreateLocation,
} from "../models/xamz-target-create-location.js";
import {
  xAmzTargetCreateMatchmakingConfigurationSchema,
  type XAmzTargetCreateMatchmakingConfiguration,
} from "../models/xamz-target-create-matchmaking-configuration.js";
import {
  xAmzTargetCreateMatchmakingRuleSetSchema,
  type XAmzTargetCreateMatchmakingRuleSet,
} from "../models/xamz-target-create-matchmaking-rule-set.js";
import {
  xAmzTargetCreatePlayerSessionSchema,
  type XAmzTargetCreatePlayerSession,
} from "../models/xamz-target-create-player-session.js";
import {
  xAmzTargetCreatePlayerSessionsSchema,
  type XAmzTargetCreatePlayerSessions,
} from "../models/xamz-target-create-player-sessions.js";
import {
  xAmzTargetCreateScriptSchema,
  type XAmzTargetCreateScript,
} from "../models/xamz-target-create-script.js";
import {
  xAmzTargetCreateVpcPeeringAuthorizationSchema,
  type XAmzTargetCreateVpcPeeringAuthorization,
} from "../models/xamz-target-create-vpc-peering-authorization.js";
import {
  xAmzTargetCreateVpcPeeringConnectionSchema,
  type XAmzTargetCreateVpcPeeringConnection,
} from "../models/xamz-target-create-vpc-peering-connection.js";
import {
  xAmzTargetDeleteAliasSchema,
  type XAmzTargetDeleteAlias,
} from "../models/xamz-target-delete-alias.js";
import {
  xAmzTargetDeleteBuildSchema,
  type XAmzTargetDeleteBuild,
} from "../models/xamz-target-delete-build.js";
import {
  xAmzTargetDeleteFleetLocationsSchema,
  type XAmzTargetDeleteFleetLocations,
} from "../models/xamz-target-delete-fleet-locations.js";
import {
  xAmzTargetDeleteFleetSchema,
  type XAmzTargetDeleteFleet,
} from "../models/xamz-target-delete-fleet.js";
import {
  xAmzTargetDeleteGameServerGroupSchema,
  type XAmzTargetDeleteGameServerGroup,
} from "../models/xamz-target-delete-game-server-group.js";
import {
  xAmzTargetDeleteGameSessionQueueSchema,
  type XAmzTargetDeleteGameSessionQueue,
} from "../models/xamz-target-delete-game-session-queue.js";
import {
  xAmzTargetDeleteLocationSchema,
  type XAmzTargetDeleteLocation,
} from "../models/xamz-target-delete-location.js";
import {
  xAmzTargetDeleteMatchmakingConfigurationSchema,
  type XAmzTargetDeleteMatchmakingConfiguration,
} from "../models/xamz-target-delete-matchmaking-configuration.js";
import {
  xAmzTargetDeleteMatchmakingRuleSetSchema,
  type XAmzTargetDeleteMatchmakingRuleSet,
} from "../models/xamz-target-delete-matchmaking-rule-set.js";
import {
  xAmzTargetDeleteScalingPolicySchema,
  type XAmzTargetDeleteScalingPolicy,
} from "../models/xamz-target-delete-scaling-policy.js";
import {
  xAmzTargetDeleteScriptSchema,
  type XAmzTargetDeleteScript,
} from "../models/xamz-target-delete-script.js";
import {
  xAmzTargetDeleteVpcPeeringAuthorizationSchema,
  type XAmzTargetDeleteVpcPeeringAuthorization,
} from "../models/xamz-target-delete-vpc-peering-authorization.js";
import {
  xAmzTargetDeleteVpcPeeringConnectionSchema,
  type XAmzTargetDeleteVpcPeeringConnection,
} from "../models/xamz-target-delete-vpc-peering-connection.js";
import {
  xAmzTargetDeregisterComputeSchema,
  type XAmzTargetDeregisterCompute,
} from "../models/xamz-target-deregister-compute.js";
import {
  xAmzTargetDeregisterGameServerSchema,
  type XAmzTargetDeregisterGameServer,
} from "../models/xamz-target-deregister-game-server.js";
import {
  xAmzTargetDescribeAliasSchema,
  type XAmzTargetDescribeAlias,
} from "../models/xamz-target-describe-alias.js";
import {
  xAmzTargetDescribeBuildSchema,
  type XAmzTargetDescribeBuild,
} from "../models/xamz-target-describe-build.js";
import {
  xAmzTargetDescribeComputeSchema,
  type XAmzTargetDescribeCompute,
} from "../models/xamz-target-describe-compute.js";
import {
  xAmzTargetDescribeEc2InstanceLimitsSchema,
  type XAmzTargetDescribeEc2InstanceLimits,
} from "../models/xamz-target-describe-ec2-instance-limits.js";
import {
  xAmzTargetDescribeFleetAttributesSchema,
  type XAmzTargetDescribeFleetAttributes,
} from "../models/xamz-target-describe-fleet-attributes.js";
import {
  xAmzTargetDescribeFleetCapacitySchema,
  type XAmzTargetDescribeFleetCapacity,
} from "../models/xamz-target-describe-fleet-capacity.js";
import {
  xAmzTargetDescribeFleetEventsSchema,
  type XAmzTargetDescribeFleetEvents,
} from "../models/xamz-target-describe-fleet-events.js";
import {
  xAmzTargetDescribeFleetLocationAttributesSchema,
  type XAmzTargetDescribeFleetLocationAttributes,
} from "../models/xamz-target-describe-fleet-location-attributes.js";
import {
  xAmzTargetDescribeFleetLocationCapacitySchema,
  type XAmzTargetDescribeFleetLocationCapacity,
} from "../models/xamz-target-describe-fleet-location-capacity.js";
import {
  xAmzTargetDescribeFleetLocationUtilizationSchema,
  type XAmzTargetDescribeFleetLocationUtilization,
} from "../models/xamz-target-describe-fleet-location-utilization.js";
import {
  xAmzTargetDescribeFleetPortSettingsSchema,
  type XAmzTargetDescribeFleetPortSettings,
} from "../models/xamz-target-describe-fleet-port-settings.js";
import {
  xAmzTargetDescribeFleetUtilizationSchema,
  type XAmzTargetDescribeFleetUtilization,
} from "../models/xamz-target-describe-fleet-utilization.js";
import {
  xAmzTargetDescribeGameServerGroupSchema,
  type XAmzTargetDescribeGameServerGroup,
} from "../models/xamz-target-describe-game-server-group.js";
import {
  xAmzTargetDescribeGameServerInstancesSchema,
  type XAmzTargetDescribeGameServerInstances,
} from "../models/xamz-target-describe-game-server-instances.js";
import {
  xAmzTargetDescribeGameServerSchema,
  type XAmzTargetDescribeGameServer,
} from "../models/xamz-target-describe-game-server.js";
import {
  xAmzTargetDescribeGameSessionDetailsSchema,
  type XAmzTargetDescribeGameSessionDetails,
} from "../models/xamz-target-describe-game-session-details.js";
import {
  xAmzTargetDescribeGameSessionPlacementSchema,
  type XAmzTargetDescribeGameSessionPlacement,
} from "../models/xamz-target-describe-game-session-placement.js";
import {
  xAmzTargetDescribeGameSessionQueuesSchema,
  type XAmzTargetDescribeGameSessionQueues,
} from "../models/xamz-target-describe-game-session-queues.js";
import {
  xAmzTargetDescribeGameSessionsSchema,
  type XAmzTargetDescribeGameSessions,
} from "../models/xamz-target-describe-game-sessions.js";
import {
  xAmzTargetDescribeInstancesSchema,
  type XAmzTargetDescribeInstances,
} from "../models/xamz-target-describe-instances.js";
import {
  xAmzTargetDescribeMatchmakingConfigurationsSchema,
  type XAmzTargetDescribeMatchmakingConfigurations,
} from "../models/xamz-target-describe-matchmaking-configurations.js";
import {
  xAmzTargetDescribeMatchmakingRuleSetsSchema,
  type XAmzTargetDescribeMatchmakingRuleSets,
} from "../models/xamz-target-describe-matchmaking-rule-sets.js";
import {
  xAmzTargetDescribeMatchmakingSchema,
  type XAmzTargetDescribeMatchmaking,
} from "../models/xamz-target-describe-matchmaking.js";
import {
  xAmzTargetDescribePlayerSessionsSchema,
  type XAmzTargetDescribePlayerSessions,
} from "../models/xamz-target-describe-player-sessions.js";
import {
  xAmzTargetDescribeRuntimeConfigurationSchema,
  type XAmzTargetDescribeRuntimeConfiguration,
} from "../models/xamz-target-describe-runtime-configuration.js";
import {
  xAmzTargetDescribeScalingPoliciesSchema,
  type XAmzTargetDescribeScalingPolicies,
} from "../models/xamz-target-describe-scaling-policies.js";
import {
  xAmzTargetDescribeScriptSchema,
  type XAmzTargetDescribeScript,
} from "../models/xamz-target-describe-script.js";
import {
  xAmzTargetDescribeVpcPeeringAuthorizationsSchema,
  type XAmzTargetDescribeVpcPeeringAuthorizations,
} from "../models/xamz-target-describe-vpc-peering-authorizations.js";
import {
  xAmzTargetDescribeVpcPeeringConnectionsSchema,
  type XAmzTargetDescribeVpcPeeringConnections,
} from "../models/xamz-target-describe-vpc-peering-connections.js";
import {
  xAmzTargetGetComputeAccessSchema,
  type XAmzTargetGetComputeAccess,
} from "../models/xamz-target-get-compute-access.js";
import {
  xAmzTargetGetComputeAuthTokenSchema,
  type XAmzTargetGetComputeAuthToken,
} from "../models/xamz-target-get-compute-auth-token.js";
import {
  xAmzTargetGetGameSessionLogUrlSchema,
  type XAmzTargetGetGameSessionLogUrl,
} from "../models/xamz-target-get-game-session-log-url.js";
import {
  xAmzTargetGetInstanceAccessSchema,
  type XAmzTargetGetInstanceAccess,
} from "../models/xamz-target-get-instance-access.js";
import {
  xAmzTargetListAliasesSchema,
  type XAmzTargetListAliases,
} from "../models/xamz-target-list-aliases.js";
import { xAmzTargetListBuildsSchema, type XAmzTargetListBuilds } from "../models/xamz-target-list-builds.js";
import {
  xAmzTargetListComputeSchema,
  type XAmzTargetListCompute,
} from "../models/xamz-target-list-compute.js";
import { xAmzTargetListFleetsSchema, type XAmzTargetListFleets } from "../models/xamz-target-list-fleets.js";
import {
  xAmzTargetListGameServerGroupsSchema,
  type XAmzTargetListGameServerGroups,
} from "../models/xamz-target-list-game-server-groups.js";
import {
  xAmzTargetListGameServersSchema,
  type XAmzTargetListGameServers,
} from "../models/xamz-target-list-game-servers.js";
import {
  xAmzTargetListLocationsSchema,
  type XAmzTargetListLocations,
} from "../models/xamz-target-list-locations.js";
import {
  xAmzTargetListScriptsSchema,
  type XAmzTargetListScripts,
} from "../models/xamz-target-list-scripts.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetPutScalingPolicySchema,
  type XAmzTargetPutScalingPolicy,
} from "../models/xamz-target-put-scaling-policy.js";
import {
  xAmzTargetRegisterComputeSchema,
  type XAmzTargetRegisterCompute,
} from "../models/xamz-target-register-compute.js";
import {
  xAmzTargetRegisterGameServerSchema,
  type XAmzTargetRegisterGameServer,
} from "../models/xamz-target-register-game-server.js";
import {
  xAmzTargetRequestUploadCredentialsSchema,
  type XAmzTargetRequestUploadCredentials,
} from "../models/xamz-target-request-upload-credentials.js";
import {
  xAmzTargetResolveAliasSchema,
  type XAmzTargetResolveAlias,
} from "../models/xamz-target-resolve-alias.js";
import {
  xAmzTargetResumeGameServerGroupSchema,
  type XAmzTargetResumeGameServerGroup,
} from "../models/xamz-target-resume-game-server-group.js";
import {
  xAmzTargetSearchGameSessionsSchema,
  type XAmzTargetSearchGameSessions,
} from "../models/xamz-target-search-game-sessions.js";
import {
  xAmzTargetStartFleetActionsSchema,
  type XAmzTargetStartFleetActions,
} from "../models/xamz-target-start-fleet-actions.js";
import {
  xAmzTargetStartGameSessionPlacementSchema,
  type XAmzTargetStartGameSessionPlacement,
} from "../models/xamz-target-start-game-session-placement.js";
import {
  xAmzTargetStartMatchBackfillSchema,
  type XAmzTargetStartMatchBackfill,
} from "../models/xamz-target-start-match-backfill.js";
import {
  xAmzTargetStartMatchmakingSchema,
  type XAmzTargetStartMatchmaking,
} from "../models/xamz-target-start-matchmaking.js";
import {
  xAmzTargetStopFleetActionsSchema,
  type XAmzTargetStopFleetActions,
} from "../models/xamz-target-stop-fleet-actions.js";
import {
  xAmzTargetStopGameSessionPlacementSchema,
  type XAmzTargetStopGameSessionPlacement,
} from "../models/xamz-target-stop-game-session-placement.js";
import {
  xAmzTargetStopMatchmakingSchema,
  type XAmzTargetStopMatchmaking,
} from "../models/xamz-target-stop-matchmaking.js";
import {
  xAmzTargetSuspendGameServerGroupSchema,
  type XAmzTargetSuspendGameServerGroup,
} from "../models/xamz-target-suspend-game-server-group.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateAliasSchema,
  type XAmzTargetUpdateAlias,
} from "../models/xamz-target-update-alias.js";
import {
  xAmzTargetUpdateBuildSchema,
  type XAmzTargetUpdateBuild,
} from "../models/xamz-target-update-build.js";
import {
  xAmzTargetUpdateFleetAttributesSchema,
  type XAmzTargetUpdateFleetAttributes,
} from "../models/xamz-target-update-fleet-attributes.js";
import {
  xAmzTargetUpdateFleetCapacitySchema,
  type XAmzTargetUpdateFleetCapacity,
} from "../models/xamz-target-update-fleet-capacity.js";
import {
  xAmzTargetUpdateFleetPortSettingsSchema,
  type XAmzTargetUpdateFleetPortSettings,
} from "../models/xamz-target-update-fleet-port-settings.js";
import {
  xAmzTargetUpdateGameServerGroupSchema,
  type XAmzTargetUpdateGameServerGroup,
} from "../models/xamz-target-update-game-server-group.js";
import {
  xAmzTargetUpdateGameServerSchema,
  type XAmzTargetUpdateGameServer,
} from "../models/xamz-target-update-game-server.js";
import {
  xAmzTargetUpdateGameSessionQueueSchema,
  type XAmzTargetUpdateGameSessionQueue,
} from "../models/xamz-target-update-game-session-queue.js";
import {
  xAmzTargetUpdateGameSessionSchema,
  type XAmzTargetUpdateGameSession,
} from "../models/xamz-target-update-game-session.js";
import {
  xAmzTargetUpdateMatchmakingConfigurationSchema,
  type XAmzTargetUpdateMatchmakingConfiguration,
} from "../models/xamz-target-update-matchmaking-configuration.js";
import {
  xAmzTargetUpdateRuntimeConfigurationSchema,
  type XAmzTargetUpdateRuntimeConfiguration,
} from "../models/xamz-target-update-runtime-configuration.js";
import {
  xAmzTargetUpdateScriptSchema,
  type XAmzTargetUpdateScript,
} from "../models/xamz-target-update-script.js";
import {
  xAmzTargetValidateMatchmakingRuleSetSchema,
  type XAmzTargetValidateMatchmakingRuleSet,
} from "../models/xamz-target-validate-matchmaking-rule-set.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AmazonGamelift {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Match
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Registers a player's
   * acceptance or rejection of a proposed FlexMatch match. A matchmaking configuration may require
   * player acceptance; if so, then matches built with that configuration cannot be completed unless
   * all players accept the proposed match within a specified time limit. When FlexMatch builds a
   * match, all the matchmaking tickets involved in the proposed match are placed into status
   * REQUIRES_ACCEPTANCE. This is a trigger for your game to get acceptance from all players in each
   * ticket. Calls to this action are only valid for tickets that are in this status; calls for
   * tickets not in this status result in an error. To register acceptance, specify the ticket ID,
   * one or more players, and an acceptance response. When all players have accepted, Amazon
   * GameLift Servers advances the matchmaking tickets to status PLACING, and attempts to create a
   * new game session for the match. If any player rejects the match, or if acceptances are not
   * received before a specified timeout, the proposed match is dropped. Each matchmaking ticket in
   * the failed match is handled as follows: If the ticket has one or more players who rej
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.AcceptMatchError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptMatch(
    request: AmazonGamelift.AcceptMatchRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.AcceptMatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AcceptMatch"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.AcceptMatchError,
      },
      options,
    );
  }

  /**
   * Claim Game Server
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Locates an available game server
   * and temporarily reserves it to host gameplay and players. This operation is called from a game
   * client or client service (such as a matchmaker) to request hosting resources for a new game
   * session. In response, Amazon GameLift Servers FleetIQ locates an available game server, places
   * it in CLAIMED status for 60 seconds, and returns connection information that players can use to
   * connect to the game server. To claim a game server, identify a game server group. You can also
   * specify a game server ID, although this approach bypasses Amazon GameLift Servers FleetIQ
   * placement optimization. Optionally, include game data to pass to the game server at the start
   * of a game session, such as a game map or player information. Add filter options to further
   * restrict how a game server is chosen, such as only allowing game servers on ACTIVE instances to
   * be claimed. When a game server is successfully claimed, connection information is returned. A
   * claimed game server's utilization status remains AVAILABLE while the claim status is set to
   * CLAIMED for up to 60 seconds. This time period gives the game server time to
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ClaimGameServerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  claimGameServer(
    request: AmazonGamelift.ClaimGameServerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ClaimGameServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ClaimGameServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetClaimGameServerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ClaimGameServerError,
      },
      options,
    );
  }

  /**
   * Create Alias
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Creates an alias for a
   * fleet. In most situations, you can use an alias ID in place of a fleet ID. An alias provides a
   * level of abstraction for a fleet that is useful when redirecting player traffic from one fleet
   * to another, such as when updating your game build. Amazon GameLift Servers supports two types
   * of routing strategies for aliases: simple and terminal. A simple alias points to an active
   * fleet. A terminal alias is used to display messaging or link to a URL instead of routing
   * players to an active fleet. For example, you might use a terminal alias when a game version is
   * no longer supported and you want to direct players to an upgrade site. To create a fleet alias,
   * specify an alias name, routing strategy, and optional description. Each simple alias can point
   * to only one fleet, but a fleet can have multiple aliases. If successful, a new alias record is
   * returned, including an alias ID and an ARN. You can reassign an alias to another fleet by
   * calling UpdateAlias. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAlias(
    request: AmazonGamelift.CreateAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateAliasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateAliasError,
      },
      options,
    );
  }

  /**
   * Create Build
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere Creates a new Amazon GameLift
   * Servers build resource for your game server binary files. Combine game server binaries into a
   * zip file for use with Amazon GameLift Servers. When setting up a new game build for Amazon
   * GameLift Servers, we recommend using the CLI command upload-build . This helper command
   * combines two tasks: (1) it uploads your build files from a file directory to an Amazon GameLift
   * Servers Amazon S3 location, and (2) it creates a new build resource. You can use the
   * CreateBuild operation in the following scenarios: Create a new game build with build files that
   * are in an Amazon S3 location under an Amazon Web Services account that you control. To use this
   * option, you give Amazon GameLift Servers access to the Amazon S3 bucket. With permissions in
   * place, specify a build name, operating system, and the Amazon S3 storage location of your game
   * build. Upload your build files to a Amazon GameLift Servers Amazon S3 location. To use this
   * option, specify a build name and operating system. This operation creates a new build resource
   * and also returns an Amazon S3 location with temporary access credentials. Use the creden
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateBuildError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBuild(
    request: AmazonGamelift.CreateBuildRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateBuildError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateBuild"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateBuildSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateBuildError,
      },
      options,
    );
  }

  /**
   * Create Fleet
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Creates a fleet of
   * compute resources to host your game servers. Use this operation to set up a fleet for the
   * following compute types: Managed EC2 fleet An EC2 fleet is a set of Amazon Elastic Compute
   * Cloud (Amazon EC2) instances. Your game server build is deployed to each fleet instance. Amazon
   * GameLift Servers manages the fleet's instances and controls the lifecycle of game server
   * processes, which host game sessions for players. EC2 fleets can have instances in multiple
   * locations. Each instance in the fleet is designated a Compute. To create an EC2 fleet, provide
   * these required parameters: Either BuildId or ScriptId ComputeType set to EC2 (the default
   * value) EC2InboundPermissions EC2InstanceType FleetType Name RuntimeConfiguration with at least
   * one ServerProcesses configuration If successful, this operation creates a new fleet resource
   * and places it in NEW status while Amazon GameLift Servers initiates the fleet creation
   * workflow. To debug your fleet, fetch logs, view performance metrics or other actions on the
   * fleet, create a development fleet with port 22/3389 open. As a best practice, we recommend
   * opening p
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateFleetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFleet(
    request: AmazonGamelift.CreateFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateFleetError,
      },
      options,
    );
  }

  /**
   * Create Fleet Locations
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Adds remote locations
   * to an EC2 fleet and begins populating the new locations with instances. The new instances
   * conform to the fleet's instance type, auto-scaling, and other configuration settings. You can't
   * add remote locations to a fleet that resides in an Amazon Web Services Region that doesn't
   * support multiple locations. Fleets created prior to March 2021 can't support multiple
   * locations. To add fleet locations, specify the fleet to be updated and provide a list of one or
   * more locations. If successful, this operation returns the list of added locations with their
   * status set to NEW. Amazon GameLift Servers initiates the process of starting an instance in
   * each added location. You can track the status of each new location by monitoring location
   * creation events using DescribeFleetEvents. Learn more Setting up fleets Update fleet locations
   * Amazon GameLift Servers service locations for managed hosting.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateFleetLocationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFleetLocations(
    request: AmazonGamelift.CreateFleetLocationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateFleetLocationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateFleetLocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateFleetLocationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateFleetLocationsError,
      },
      options,
    );
  }

  /**
   * Create Game Server Group
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Creates a Amazon GameLift Servers
   * FleetIQ game server group for managing game hosting on a collection of Amazon Elastic Compute
   * Cloud instances for game hosting. This operation creates the game server group, creates an Auto
   * Scaling group in your Amazon Web Services account, and establishes a link between the two
   * groups. You can view the status of your game server groups in the Amazon GameLift Servers
   * console. Game server group metrics and events are emitted to Amazon CloudWatch. Before creating
   * a new game server group, you must have the following: An Amazon Elastic Compute Cloud launch
   * template that specifies how to launch Amazon Elastic Compute Cloud instances with your game
   * server build. For more information, see Launching an Instance from a Launch Template in the
   * Amazon Elastic Compute Cloud User Guide. An IAM role that extends limited access to your Amazon
   * Web Services account to allow Amazon GameLift Servers FleetIQ to create and interact with the
   * Auto Scaling group. For more information, see Create IAM roles for cross-service interaction in
   * the Amazon GameLift Servers FleetIQ Developer Guide. To create a new game se
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateGameServerGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGameServerGroup(
    request: AmazonGamelift.CreateGameServerGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateGameServerGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateGameServerGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateGameServerGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateGameServerGroupError,
      },
      options,
    );
  }

  /**
   * Create Game Session
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Creates a multiplayer
   * game session for players in a specific fleet location. This operation prompts an available
   * server process to start a game session and retrieves connection information for the new game
   * session. As an alternative, consider using the Amazon GameLift Servers game session placement
   * feature with StartGameSessionPlacement, which uses the FleetIQ algorithm and queues to optimize
   * the placement process. When creating a game session, you specify exactly where you want to
   * place it and provide a set of game session configuration settings. The target fleet must be in
   * ACTIVE status. You can use this operation in the following ways: To create a game session on an
   * instance in a fleet's home Region, provide a fleet or alias ID along with your game session
   * configuration. To create a game session on an instance in a fleet's remote location, provide a
   * fleet or alias ID and a location name, along with your game session configuration. To create a
   * game session on an instance in an Anywhere fleet, specify the fleet's custom location. If
   * successful, Amazon GameLift Servers initiates a workflow to start a new game s
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateGameSessionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGameSession(
    request: AmazonGamelift.CreateGameSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateGameSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateGameSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateGameSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateGameSessionError,
      },
      options,
    );
  }

  /**
   * Create Game Session Queue
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Creates a placement
   * queue that processes requests for new game sessions. A queue finds the best available game
   * server, then prompts it to start a new game session. A game session queue is configured with a
   * set of destinations (Amazon GameLift Servers fleets or aliases) that determine where the queue
   * can place new game sessions. These destinations can span multiple Amazon Web Services Regions,
   * can use different instance types, and can include both Spot and On-Demand fleets. If the queue
   * includes multi-location fleets, the queue can place game sessions in any of a fleet's remote
   * locations. You can configure a queue to determine how it selects the best available placement
   * for a new game session. Queues can prioritize placement decisions based on a combination of
   * location, hosting cost, and player latency. You can set up the queue to use the default
   * prioritization or provide alternate instructions using PriorityConfiguration. Request options
   * Use this operation to make these common types of requests. Create a queue with the minimum
   * required parameters. Name Destinations (This parameter isn't required, but a queue ca
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateGameSessionQueueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGameSessionQueue(
    request: AmazonGamelift.CreateGameSessionQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateGameSessionQueueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateGameSessionQueue"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateGameSessionQueueSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateGameSessionQueueError,
      },
      options,
    );
  }

  /**
   * Create Location
   *
   * @remarks
   * This API works with the following fleet types: Anywhere Creates a custom location for use in an
   * Anywhere fleet.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateLocationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLocation(
    request: AmazonGamelift.CreateLocationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateLocationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLocation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateLocationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateLocationError,
      },
      options,
    );
  }

  /**
   * Create Matchmaking Configuration
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Defines a new
   * matchmaking configuration for use with FlexMatch. Whether you are using FlexMatch with Amazon
   * GameLift Servers hosting or as a standalone matchmaking service, the matchmaking configuration
   * sets out rules for matching players and forming teams. If you're also using Amazon GameLift
   * Servers hosting, it defines how to start game sessions for each match. Your matchmaking system
   * can use multiple configurations to handle different game scenarios. All matchmaking requests
   * identify the matchmaking configuration to use and provide player attributes consistent with
   * that configuration. To create a matchmaking configuration, you must provide the following:
   * configuration name and FlexMatch mode (with or without Amazon GameLift Servers hosting); a rule
   * set that specifies how to evaluate players and find acceptable matches; whether player
   * acceptance is required; and the maximum time allowed for a matchmaking attempt. When using
   * FlexMatch with Amazon GameLift Servers hosting, you also need to identify the game session
   * queue to use when starting a game session for the match. In addition, you must set up an Amazon
   * S
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateMatchmakingConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMatchmakingConfiguration(
    request: AmazonGamelift.CreateMatchmakingConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateMatchmakingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateMatchmakingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateMatchmakingConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateMatchmakingConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Matchmaking Rule Set
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Creates a new rule set
   * for FlexMatch matchmaking. A rule set describes the type of match to create, such as the number
   * and size of teams. It also sets the parameters for acceptable player matches, such as minimum
   * skill level or character type. To create a matchmaking rule set, provide unique rule set name
   * and the rule set body in JSON format. Rule sets must be defined in the same Region as the
   * matchmaking configuration they are used with. Since matchmaking rule sets cannot be edited, it
   * is a good idea to check the rule set syntax using ValidateMatchmakingRuleSet before creating a
   * new rule set. Learn more Build a rule set Design a matchmaker Matchmaking with FlexMatch
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateMatchmakingRuleSetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMatchmakingRuleSet(
    request: AmazonGamelift.CreateMatchmakingRuleSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateMatchmakingRuleSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateMatchmakingRuleSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateMatchmakingRuleSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateMatchmakingRuleSetError,
      },
      options,
    );
  }

  /**
   * Create Player Session
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Reserves an open player
   * slot in a game session for a player. New player sessions can be created in any game session
   * with an open slot that is in ACTIVE status and has a player creation policy of ACCEPT_ALL. You
   * can add a group of players to a game session with CreatePlayerSessions . To create a player
   * session, specify a game session ID, player ID, and optionally a set of player data. If
   * successful, a slot is reserved in the game session for the player and a new PlayerSessions
   * object is returned with a player session ID. The player references the player session ID when
   * sending a connection request to the game session, and the game server can use it to validate
   * the player reservation with the Amazon GameLift Servers service. Player sessions cannot be
   * updated. The maximum number of players per game session is 200. It is not adjustable. Related
   * actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreatePlayerSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPlayerSession(
    request: AmazonGamelift.CreatePlayerSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreatePlayerSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePlayerSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreatePlayerSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreatePlayerSessionError,
      },
      options,
    );
  }

  /**
   * Create Player Sessions
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Reserves open slots in
   * a game session for a group of players. New player sessions can be created in any game session
   * with an open slot that is in ACTIVE status and has a player creation policy of ACCEPT_ALL. To
   * add a single player to a game session, use CreatePlayerSession To create player sessions,
   * specify a game session ID and a list of player IDs. Optionally, provide a set of player data
   * for each player ID. If successful, a slot is reserved in the game session for each player, and
   * new PlayerSession objects are returned with player session IDs. Each player references their
   * player session ID when sending a connection request to the game session, and the game server
   * can use it to validate the player reservation with the Amazon GameLift Servers service. Player
   * sessions cannot be updated. The maximum number of players per game session is 200. It is not
   * adjustable. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreatePlayerSessionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPlayerSessions(
    request: AmazonGamelift.CreatePlayerSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreatePlayerSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePlayerSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreatePlayerSessionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreatePlayerSessionsError,
      },
      options,
    );
  }

  /**
   * Create Script
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere Creates a new script record for
   * your Amazon GameLift Servers Realtime script. Realtime scripts are JavaScript that provide
   * configuration settings and optional custom game logic for your game. The script is deployed
   * when you create a Amazon GameLift Servers Realtime fleet to host your game sessions. Script
   * logic is executed during an active game session. To create a new script record, specify a
   * script name and provide the script file(s). The script files and all dependencies must be
   * zipped into a single file. You can pull the zip file from either of these locations: A locally
   * available directory. Use the ZipFile parameter for this option. An Amazon Simple Storage
   * Service (Amazon S3) bucket under your Amazon Web Services account. Use the StorageLocation
   * parameter for this option. You'll need to have an Identity Access Management (IAM) role that
   * allows the Amazon GameLift Servers service to access your S3 bucket. If the call is successful,
   * a new script record is created with a unique script ID. If the script file is provided as a
   * local file, the file is uploaded to an Amazon GameLift Servers-owned S3 bucket and the script
   * re
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateScriptError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createScript(
    request: AmazonGamelift.CreateScriptRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateScriptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateScript"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateScriptSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateScriptError,
      },
      options,
    );
  }

  /**
   * Create Vpc Peering Authorization
   *
   * @remarks
   * This API works with the following fleet types: EC2 Requests authorization to create or delete a
   * peer connection between the VPC for your Amazon GameLift Servers fleet and a virtual private
   * cloud (VPC) in your Amazon Web Services account. VPC peering enables the game servers on your
   * fleet to communicate directly with other Amazon Web Services resources. After you've received
   * authorization, use CreateVpcPeeringConnection to establish the peering connection. For more
   * information, see VPC Peering with Amazon GameLift Servers Fleets. You can peer with VPCs that
   * are owned by any Amazon Web Services account you have access to, including the account that you
   * use to manage your Amazon GameLift Servers fleets. You cannot peer with VPCs that are in
   * different Regions. To request authorization to create a connection, call this operation from
   * the Amazon Web Services account with the VPC that you want to peer to your Amazon GameLift
   * Servers fleet. For example, to enable your game servers to retrieve data from a DynamoDB table,
   * use the account that manages that DynamoDB resource. Identify the following values: (1) The ID
   * of the VPC that you want to peer with, and (2) the ID of the Amazon Web Servi
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateVpcPeeringAuthorizationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcPeeringAuthorization(
    request: AmazonGamelift.CreateVpcPeeringAuthorizationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateVpcPeeringAuthorizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateVpcPeeringAuthorization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateVpcPeeringAuthorizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateVpcPeeringAuthorizationError,
      },
      options,
    );
  }

  /**
   * Create Vpc Peering Connection
   *
   * @remarks
   * This API works with the following fleet types: EC2 Establishes a VPC peering connection between
   * a virtual private cloud (VPC) in an Amazon Web Services account with the VPC for your Amazon
   * GameLift Servers fleet. VPC peering enables the game servers on your fleet to communicate
   * directly with other Amazon Web Services resources. You can peer with VPCs in any Amazon Web
   * Services account that you have access to, including the account that you use to manage your
   * Amazon GameLift Servers fleets. You cannot peer with VPCs that are in different Regions. For
   * more information, see VPC Peering with Amazon GameLift Servers Fleets. Before calling this
   * operation to establish the peering connection, you first need to use
   * CreateVpcPeeringAuthorization and identify the VPC you want to peer with. Once the
   * authorization for the specified VPC is issued, you have 24 hours to establish the connection.
   * These two operations handle all tasks necessary to peer the two VPCs, including acceptance,
   * updating routing tables, etc. To establish the connection, call this operation from the Amazon
   * Web Services account that is used to manage the Amazon GameLift Servers fleets. Identify the
   * following values: (1) The I
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.CreateVpcPeeringConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcPeeringConnection(
    request: AmazonGamelift.CreateVpcPeeringConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.CreateVpcPeeringConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateVpcPeeringConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateVpcPeeringConnectionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.CreateVpcPeeringConnectionError,
      },
      options,
    );
  }

  /**
   * Delete Alias
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Deletes an alias. This
   * operation removes all record of the alias. Game clients attempting to access a server process
   * using the deleted alias receive an error. To delete an alias, specify the alias ID to be
   * deleted. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAlias(
    request: AmazonGamelift.DeleteAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteAliasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteAliasError,
      },
      options,
    );
  }

  /**
   * Delete Build
   *
   * @remarks
   * This API works with the following fleet types: EC2 Deletes a build. This operation permanently
   * deletes the build resource and any uploaded build files. Deleting a build does not affect the
   * status of any active fleets using the build, but you can no longer create new fleets with the
   * deleted build. To delete a build, specify the build ID. Learn more Upload a Custom Server Build
   * All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteBuildError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBuild(
    request: AmazonGamelift.DeleteBuildRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteBuildError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteBuild"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBuildSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteBuildError,
      },
      options,
    );
  }

  /**
   * Delete Fleet
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere Deletes all resources and
   * information related to a fleet and shuts down any currently running fleet instances, including
   * those in remote locations. If the fleet being deleted has a VPC peering connection, you first
   * need to get a valid authorization (good for 24 hours) by calling CreateVpcPeeringAuthorization.
   * You don't need to explicitly delete the VPC peering connection. To delete a fleet, specify the
   * fleet ID to be terminated. During the deletion process, the fleet status is changed to
   * DELETING. When completed, the status switches to TERMINATED and the fleet event FLEET_DELETED
   * is emitted. Learn more Setting up Amazon GameLift Servers Fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteFleetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFleet(
    request: AmazonGamelift.DeleteFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteFleetError,
      },
      options,
    );
  }

  /**
   * Delete Fleet Locations
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Removes locations from
   * a multi-location fleet. When deleting a location, all game server processes and all instances
   * that are still active in the location are shut down. To delete fleet locations, identify the
   * fleet ID and provide a list of the locations to be deleted. If successful, GameLift sets the
   * location status to DELETING, and begins to shut down existing server processes and terminate
   * instances in each location being deleted. When completed, the location status changes to
   * TERMINATED. Learn more Setting up Amazon GameLift Servers fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteFleetLocationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFleetLocations(
    request: AmazonGamelift.DeleteFleetLocationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteFleetLocationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFleetLocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteFleetLocationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteFleetLocationsError,
      },
      options,
    );
  }

  /**
   * Delete Game Server Group
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Terminates a game server group and
   * permanently deletes the game server group record. You have several options for how these
   * resources are impacted when deleting the game server group. Depending on the type of delete
   * operation selected, this operation might affect these resources: The game server group The
   * corresponding Auto Scaling group All game servers that are currently running in the group To
   * delete a game server group, identify the game server group to delete and specify the type of
   * delete operation to initiate. Game server groups can only be deleted if they are in ACTIVE or
   * ERROR status. If the delete request is successful, a series of operations are kicked off. The
   * game server group status is changed to DELETE_SCHEDULED, which prevents new game servers from
   * being registered and stops automatic scaling activity. Once all game servers in the game server
   * group are deregistered, Amazon GameLift Servers FleetIQ can begin deleting resources. If any of
   * the delete operations fail, the game server group is placed in ERROR status. Amazon GameLift
   * Servers FleetIQ emits delete events to Amazon CloudWatch. Learn more Amazon Gam
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteGameServerGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGameServerGroup(
    request: AmazonGamelift.DeleteGameServerGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteGameServerGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteGameServerGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteGameServerGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteGameServerGroupError,
      },
      options,
    );
  }

  /**
   * Delete Game Session Queue
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Deletes a game session
   * queue. Once a queue is successfully deleted, unfulfilled StartGameSessionPlacement requests
   * that reference the queue will fail. To delete a queue, specify the queue name.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteGameSessionQueueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGameSessionQueue(
    request: AmazonGamelift.DeleteGameSessionQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteGameSessionQueueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteGameSessionQueue"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteGameSessionQueueSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteGameSessionQueueError,
      },
      options,
    );
  }

  /**
   * Delete Location
   *
   * @remarks
   * This API works with the following fleet types: Anywhere Deletes a custom location. Before
   * deleting a custom location, review any fleets currently using the custom location and
   * deregister the location if it is in use. For more information, see DeregisterCompute.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteLocationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLocation(
    request: AmazonGamelift.DeleteLocationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteLocationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLocation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLocationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteLocationError,
      },
      options,
    );
  }

  /**
   * Delete Matchmaking Configuration
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Permanently removes a
   * FlexMatch matchmaking configuration. To delete, specify the configuration name. A matchmaking
   * configuration cannot be deleted if it is being used in any active matchmaking tickets.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteMatchmakingConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMatchmakingConfiguration(
    request: AmazonGamelift.DeleteMatchmakingConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteMatchmakingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteMatchmakingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteMatchmakingConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteMatchmakingConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Matchmaking Rule Set
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Deletes an existing
   * matchmaking rule set. To delete the rule set, provide the rule set name. Rule sets cannot be
   * deleted if they are currently being used by a matchmaking configuration. Learn more Build a
   * rule set
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteMatchmakingRuleSetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMatchmakingRuleSet(
    request: AmazonGamelift.DeleteMatchmakingRuleSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteMatchmakingRuleSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteMatchmakingRuleSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteMatchmakingRuleSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteMatchmakingRuleSetError,
      },
      options,
    );
  }

  /**
   * Delete Scaling Policy
   *
   * @remarks
   * This API works with the following fleet types: EC2, Container Deletes a fleet scaling policy.
   * Once deleted, the policy is no longer in force and Amazon GameLift Servers removes all record
   * of it. To delete a scaling policy, specify both the scaling policy name and the fleet ID it is
   * associated with. To temporarily suspend scaling policies, use StopFleetActions. This operation
   * suspends all policies for the fleet.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteScalingPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteScalingPolicy(
    request: AmazonGamelift.DeleteScalingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteScalingPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteScalingPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteScalingPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteScalingPolicyError,
      },
      options,
    );
  }

  /**
   * Delete Script
   *
   * @remarks
   * This API works with the following fleet types: EC2 Deletes a Realtime script. This operation
   * permanently deletes the script record. If script files were uploaded, they are also deleted
   * (files stored in an S3 bucket are not deleted). To delete a script, specify the script ID.
   * Before deleting a script, be sure to terminate all fleets that are deployed with the script
   * being deleted. Fleet instances periodically check for script updates, and if the script record
   * no longer exists, the instance will go into an error state and be unable to host game sessions.
   * Learn more Amazon GameLift Servers Amazon GameLift Servers Realtime Related actions All APIs by
   * task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteScriptError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteScript(
    request: AmazonGamelift.DeleteScriptRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteScriptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteScript"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteScriptSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteScriptError,
      },
      options,
    );
  }

  /**
   * Delete Vpc Peering Authorization
   *
   * @remarks
   * This API works with the following fleet types: EC2 Cancels a pending VPC peering authorization
   * for the specified VPC. If you need to delete an existing VPC peering connection, use
   * DeleteVpcPeeringConnection. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteVpcPeeringAuthorizationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcPeeringAuthorization(
    request: AmazonGamelift.DeleteVpcPeeringAuthorizationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteVpcPeeringAuthorizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteVpcPeeringAuthorization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteVpcPeeringAuthorizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteVpcPeeringAuthorizationError,
      },
      options,
    );
  }

  /**
   * Delete Vpc Peering Connection
   *
   * @remarks
   * This API works with the following fleet types: EC2 Removes a VPC peering connection. To delete
   * the connection, you must have a valid authorization for the VPC peering connection that you
   * want to delete. Once a valid authorization exists, call this operation from the Amazon Web
   * Services account that is used to manage the Amazon GameLift Servers fleets. Identify the
   * connection to delete by the connection ID and fleet ID. If successful, the connection is
   * removed. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeleteVpcPeeringConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcPeeringConnection(
    request: AmazonGamelift.DeleteVpcPeeringConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeleteVpcPeeringConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteVpcPeeringConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteVpcPeeringConnectionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeleteVpcPeeringConnectionError,
      },
      options,
    );
  }

  /**
   * Deregister Compute
   *
   * @remarks
   * This API works with the following fleet types: Anywhere Removes a compute resource from an
   * Anywhere fleet. Deregistered computes can no longer host game sessions through Amazon GameLift
   * Servers. Use this operation with an Anywhere fleet that doesn't use the Amazon GameLift Servers
   * Agent. For Anywhere fleets with the Agent, the Agent handles all compute registry tasks for
   * you. To deregister a compute, call this operation from the compute that's being deregistered
   * and specify the compute name and the fleet ID.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeregisterComputeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterCompute(
    request: AmazonGamelift.DeregisterComputeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeregisterComputeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeregisterCompute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeregisterComputeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeregisterComputeError,
      },
      options,
    );
  }

  /**
   * Deregister Game Server
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Removes the game server from a
   * game server group. As a result of this operation, the deregistered game server can no longer be
   * claimed and will not be returned in a list of active game servers. To deregister a game server,
   * specify the game server group and game server ID. If successful, this operation emits a
   * CloudWatch event with termination timestamp and reason. Learn more Amazon GameLift Servers
   * FleetIQ Guide
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DeregisterGameServerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterGameServer(
    request: AmazonGamelift.DeregisterGameServerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DeregisterGameServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeregisterGameServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeregisterGameServerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DeregisterGameServerError,
      },
      options,
    );
  }

  /**
   * Describe Alias
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves properties
   * for an alias. This operation returns all alias metadata and settings. To get an alias's target
   * fleet ID only, use ResolveAlias. To get alias properties, specify the alias ID. If successful,
   * the requested alias record is returned. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAlias(
    request: AmazonGamelift.DescribeAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeAliasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeAliasError,
      },
      options,
    );
  }

  /**
   * Describe Build
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves properties for a custom game
   * build. To request a build resource, specify a build ID. If successful, an object containing the
   * build properties is returned. Learn more Upload a Custom Server Build All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeBuildError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeBuild(
    request: AmazonGamelift.DescribeBuildRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeBuildError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeBuild"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeBuildSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeBuildError,
      },
      options,
    );
  }

  /**
   * Describe Compute
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves properties
   * for a specific compute resource in an Amazon GameLift Servers fleet. You can list all computes
   * in a fleet by calling ListCompute. Request options Provide the fleet ID and compute name. The
   * compute name varies depending on the type of fleet. For a compute in a managed EC2 fleet,
   * provide an instance ID. Each instance in the fleet is a compute. For a compute in a managed
   * container fleet, provide a compute name. In a container fleet, each game server container group
   * on a fleet instance is assigned a compute name. For a compute in an Anywhere fleet, provide a
   * registered compute name. Anywhere fleet computes are created when you register a hosting
   * resource with the fleet. Results If successful, this operation returns details for the
   * requested compute resource. Depending on the fleet's compute type, the result includes the
   * following information: For a managed EC2 fleet, this operation returns information about the
   * EC2 instance. For an Anywhere fleet, this operation returns information about the registered
   * compute.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeComputeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCompute(
    request: AmazonGamelift.DescribeComputeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeComputeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeCompute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeComputeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeComputeError,
      },
      options,
    );
  }

  /**
   * Describe EC2Instance Limits
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves the instance limits and current
   * utilization for an Amazon Web Services Region or location. Instance limits control the number
   * of instances, per instance type, per location, that your Amazon Web Services account can use.
   * Learn more at Amazon EC2 Instance Types. The information returned includes the maximum number
   * of instances allowed and your account's current usage across all fleets. This information can
   * affect your ability to scale your Amazon GameLift Servers fleets. You can request a limit
   * increase for your account by using the Service limits page in the Amazon GameLift Servers
   * console. Instance limits differ based on whether the instances are deployed in a fleet's home
   * Region or in a remote location. For remote locations, limits also differ based on the
   * combination of home Region and remote location. All requests must specify an Amazon Web
   * Services Region (either explicitly or as your default settings). To get the limit for a remote
   * location, you must also specify the location. To learn more about how Amazon GameLift Servers
   * handles locations, see Amazon GameLift Servers service locations. For example, the following r
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeEc2InstanceLimitsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEc2InstanceLimits(
    request: AmazonGamelift.DescribeEc2InstanceLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeEc2InstanceLimitsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEC2InstanceLimits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEc2InstanceLimitsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeEc2InstanceLimitsError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Attributes
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere Retrieves core fleet-wide
   * properties for fleets in an Amazon Web Services Region. Properties include the computing
   * hardware and deployment configuration for instances in the fleet. You can use this operation in
   * the following ways: To get attributes for specific fleets, provide a list of fleet IDs or fleet
   * ARNs. To get attributes for all fleets, do not provide a fleet identifier. When requesting
   * attributes for multiple fleets, use the pagination parameters to retrieve results as a set of
   * sequential pages. If successful, a FleetAttributes object is returned for each fleet requested,
   * unless the fleet identifier is not found. Some API operations limit the number of fleet IDs
   * that are allowed in one request. If a request exceeds this limit, the request fails and the
   * error message contains the maximum allowed number. Learn more Setting up Amazon GameLift
   * Servers fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeFleetAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetAttributes(
    request: AmazonGamelift.DescribeFleetAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeFleetAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetAttributesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeFleetAttributesError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Capacity
   *
   * @remarks
   * This API works with the following fleet types: EC2, Container Retrieves the resource capacity
   * settings for one or more fleets. For a container fleet, this operation also returns counts for
   * game server container groups. With multi-location fleets, this operation retrieves data for the
   * fleet's home Region only. To retrieve capacity for remote locations, see
   * https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationCapacity.html.
   * This operation can be used in the following ways: To get capacity data for one or more specific
   * fleets, provide a list of fleet IDs or fleet ARNs. To get capacity data for all fleets, do not
   * provide a fleet identifier. When requesting multiple fleets, use the pagination parameters to
   * retrieve results as a set of sequential pages. If successful, a FleetCapacity object is
   * returned for each requested fleet ID. Each FleetCapacity object includes a Location property,
   * which is set to the fleet's home Region. Capacity values are returned only for fleets that
   * currently exist. Some API operations may limit the number of fleet IDs that are allowed in one
   * request. If a request exceeds this limit, the request fails and the error message includes t
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeFleetCapacityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetCapacity(
    request: AmazonGamelift.DescribeFleetCapacityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeFleetCapacityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetCapacity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeFleetCapacitySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeFleetCapacityError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Events
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves entries from
   * a fleet's event log. Fleet events are initiated by changes in status, such as during fleet
   * creation and termination, changes in capacity, etc. If a fleet has multiple locations, events
   * are also initiated by changes to status and capacity in remote locations. You can specify a
   * time range to limit the result set. Use the pagination parameters to retrieve results as a set
   * of sequential pages. If successful, a collection of event log entries matching the request are
   * returned. Learn more Setting up Amazon GameLift Servers fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeFleetEventsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetEvents(
    request: AmazonGamelift.DescribeFleetEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeFleetEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeFleetEventsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeFleetEventsError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Location Attributes
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves information
   * on a fleet's remote locations, including life-cycle status and any suspended fleet activity.
   * This operation can be used in the following ways: To get data for specific locations, provide a
   * fleet identifier and a list of locations. Location data is returned in the order that it is
   * requested. To get data for all locations, provide a fleet identifier only. Location data is
   * returned in no particular order. When requesting attributes for multiple locations, use the
   * pagination parameters to retrieve results as a set of sequential pages. If successful, a
   * LocationAttributes object is returned for each requested location. If the fleet does not have a
   * requested location, no information is returned. Learn more Setting up Amazon GameLift Servers
   * fleets Amazon GameLift Servers service locations for managed hosting
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeFleetLocationAttributesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetLocationAttributes(
    request: AmazonGamelift.DescribeFleetLocationAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeFleetLocationAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetLocationAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetLocationAttributesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeFleetLocationAttributesError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Location Capacity
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves the resource
   * capacity settings for a fleet location. The data returned includes the current capacity (number
   * of EC2 instances) and some scaling settings for the requested fleet location. For a managed
   * container fleet, this operation also returns counts for game server container groups. Use this
   * operation to retrieve capacity information for a fleet's remote location or home Region (you
   * can also retrieve home Region capacity by calling DescribeFleetCapacity). To retrieve capacity
   * data, identify a fleet and location. If successful, a FleetCapacity object is returned for the
   * requested fleet location. Learn more Setting up Amazon GameLift Servers fleets Amazon GameLift
   * Servers service locations for managed hosting GameLift metrics for fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeFleetLocationCapacityError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetLocationCapacity(
    request: AmazonGamelift.DescribeFleetLocationCapacityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeFleetLocationCapacityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetLocationCapacity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetLocationCapacitySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeFleetLocationCapacityError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Location Utilization
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere Retrieves current usage data for a
   * fleet location. Utilization data provides a snapshot of current game hosting activity at the
   * requested location. Use this operation to retrieve utilization information for a fleet's remote
   * location or home Region (you can also retrieve home Region utilization by calling
   * DescribeFleetUtilization). To retrieve utilization data, identify a fleet and location. If
   * successful, a FleetUtilization object is returned for the requested fleet location. Learn more
   * Setting up Amazon GameLift Servers fleets Amazon GameLift Servers service locations for managed
   * hosting GameLift metrics for fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeFleetLocationUtilizationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetLocationUtilization(
    request: AmazonGamelift.DescribeFleetLocationUtilizationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeFleetLocationUtilizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetLocationUtilization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetLocationUtilizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeFleetLocationUtilizationError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Port Settings
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves a fleet's inbound connection
   * permissions. Connection permissions specify IP addresses and port settings that incoming
   * traffic can use to access server processes in the fleet. Game server processes that are running
   * in the fleet must use a port that falls within this range. Use this operation in the following
   * ways: To retrieve the port settings for a fleet, identify the fleet's unique identifier. To
   * check the status of recent updates to a fleet remote location, specify the fleet ID and a
   * location. Port setting updates can take time to propagate across all locations. If successful,
   * a set of IpPermission objects is returned for the requested fleet ID. When specifying a
   * location, this operation returns a pending status. If the requested fleet has been deleted, the
   * result set is empty. Learn more Setting up Amazon GameLift Servers fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeFleetPortSettingsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetPortSettings(
    request: AmazonGamelift.DescribeFleetPortSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeFleetPortSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetPortSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetPortSettingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeFleetPortSettingsError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Utilization
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves utilization statistics for one or
   * more fleets. Utilization data provides a snapshot of how the fleet's hosting resources are
   * currently being used. For fleets with remote locations, this operation retrieves data for the
   * fleet's home Region only. See DescribeFleetLocationUtilization to get utilization statistics
   * for a fleet's remote locations. This operation can be used in the following ways: To get
   * utilization data for one or more specific fleets, provide a list of fleet IDs or fleet ARNs. To
   * get utilization data for all fleets, do not provide a fleet identifier. When requesting
   * multiple fleets, use the pagination parameters to retrieve results as a set of sequential
   * pages. If successful, a FleetUtilization object is returned for each requested fleet ID, unless
   * the fleet identifier is not found. Each fleet utilization object includes a Location property,
   * which is set to the fleet's home Region. Some API operations may limit the number of fleet IDs
   * allowed in one request. If a request exceeds this limit, the request fails and the error
   * message includes the maximum allowed. Learn more Setting up Amazon GameLift Servers Fleet
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeFleetUtilizationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetUtilization(
    request: AmazonGamelift.DescribeFleetUtilizationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeFleetUtilizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetUtilization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetUtilizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeFleetUtilizationError,
      },
      options,
    );
  }

  /**
   * Describe Game Server
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Retrieves information for a
   * registered game server. Information includes game server status, health check info, and the
   * instance that the game server is running on. To retrieve game server information, specify the
   * game server ID. If successful, the requested game server object is returned. Learn more Amazon
   * GameLift Servers FleetIQ Guide
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeGameServerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGameServer(
    request: AmazonGamelift.DescribeGameServerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeGameServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGameServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeGameServerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeGameServerError,
      },
      options,
    );
  }

  /**
   * Describe Game Server Group
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Retrieves information on a game
   * server group. This operation returns only properties related to Amazon GameLift Servers
   * FleetIQ. To view or update properties for the corresponding Auto Scaling group, such as launch
   * template, auto scaling policies, and maximum/minimum group size, access the Auto Scaling group
   * directly. To get attributes for a game server group, provide a group name or ARN value. If
   * successful, a GameServerGroup object is returned. Learn more Amazon GameLift Servers FleetIQ
   * Guide
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeGameServerGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGameServerGroup(
    request: AmazonGamelift.DescribeGameServerGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeGameServerGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGameServerGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeGameServerGroupSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeGameServerGroupError,
      },
      options,
    );
  }

  /**
   * Describe Game Server Instances
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Retrieves status information about
   * the Amazon EC2 instances associated with a Amazon GameLift Servers FleetIQ game server group.
   * Use this operation to detect when instances are active or not available to host new game
   * servers. To request status for all instances in the game server group, provide a game server
   * group ID only. To request status for specific instances, provide the game server group ID and
   * one or more instance IDs. Use the pagination parameters to retrieve results in sequential
   * segments. If successful, a collection of GameServerInstance objects is returned. This operation
   * is not designed to be called with every game server claim request; this practice can cause you
   * to exceed your API limit, which results in errors. Instead, as a best practice, cache the
   * results and refresh your cache no more than once every 10 seconds. Learn more Amazon GameLift
   * Servers FleetIQ Guide
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeGameServerInstancesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGameServerInstances(
    request: AmazonGamelift.DescribeGameServerInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeGameServerInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGameServerInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeGameServerInstancesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeGameServerInstancesError,
      },
      options,
    );
  }

  /**
   * Describe Game Session Details
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves additional
   * game session properties, including the game session protection policy in force, for a set of
   * one or more game sessions in a specific fleet location. You can optionally filter the results
   * by current game session status. This operation can be used in the following ways: To retrieve
   * details for all game sessions that are currently running on all locations in a fleet, provide a
   * fleet or alias ID, with an optional status filter. This approach returns details from the
   * fleet's home Region and all remote locations. To retrieve details for all game sessions that
   * are currently running on a specific fleet location, provide a fleet or alias ID and a location
   * name, with optional status filter. The location can be the fleet's home Region or any remote
   * location. To retrieve details for a specific game session, provide the game session ID. This
   * approach looks for the game session ID in all fleets that reside in the Amazon Web Services
   * Region defined in the request. Use the pagination parameters to retrieve results as a set of
   * sequential pages. If successful, a GameSessionDetail object is returned for each
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeGameSessionDetailsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGameSessionDetails(
    request: AmazonGamelift.DescribeGameSessionDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeGameSessionDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGameSessionDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeGameSessionDetailsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeGameSessionDetailsError,
      },
      options,
    );
  }

  /**
   * Describe Game Session Placement
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves information,
   * including current status, about a game session placement request. To get game session placement
   * details, specify the placement ID. This operation is not designed to be continually called to
   * track game session status. This practice can cause you to exceed your API limit, which results
   * in errors. Instead, you must configure an Amazon Simple Notification Service (SNS) topic to
   * receive notifications from FlexMatch or queues. Continuously polling with
   * DescribeGameSessionPlacement should only be used for games in development with low game session
   * usage. For a reference implementation of event-based game session placement tracking, see
   * Event-based game session placement guidance in the Amazon GameLift Toolkit.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeGameSessionPlacementError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGameSessionPlacement(
    request: AmazonGamelift.DescribeGameSessionPlacementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeGameSessionPlacementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGameSessionPlacement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeGameSessionPlacementSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeGameSessionPlacementError,
      },
      options,
    );
  }

  /**
   * Describe Game Session Queues
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves the
   * properties for one or more game session queues. When requesting multiple queues, use the
   * pagination parameters to retrieve results as a set of sequential pages. When specifying a list
   * of queues, objects are returned only for queues that currently exist in the Region. Learn more
   * View Your Queues
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeGameSessionQueuesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGameSessionQueues(
    request: AmazonGamelift.DescribeGameSessionQueuesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeGameSessionQueuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGameSessionQueues"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeGameSessionQueuesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeGameSessionQueuesError,
      },
      options,
    );
  }

  /**
   * Describe Game Sessions
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves a set of one
   * or more game sessions in a specific fleet location. You can optionally filter the results by
   * current game session status. This operation can be used in the following ways: To retrieve all
   * game sessions that are currently running on all locations in a fleet, provide a fleet or alias
   * ID, with an optional status filter. This approach returns all game sessions in the fleet's home
   * Region and all remote locations. To retrieve all game sessions that are currently running on a
   * specific fleet location, provide a fleet or alias ID and a location name, with optional status
   * filter. The location can be the fleet's home Region or any remote location. To retrieve a
   * specific game session, provide the game session ID. This approach looks for the game session ID
   * in all fleets that reside in the Amazon Web Services Region defined in the request. Use the
   * pagination parameters to retrieve results as a set of sequential pages. If successful, a
   * GameSession object is returned for each game session that matches the request. This operation
   * is not designed to be continually called to track game session status. This
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeGameSessionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGameSessions(
    request: AmazonGamelift.DescribeGameSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeGameSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeGameSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeGameSessionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeGameSessionsError,
      },
      options,
    );
  }

  /**
   * Describe Instances
   *
   * @remarks
   * This API works with the following fleet types: EC2, Container Retrieves information about the
   * EC2 instances in an Amazon GameLift Servers managed fleet, including instance ID, connection
   * data, and status. You can use this operation with a multi-location fleet to get
   * location-specific instance information. As an alternative, use the operations
   * https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListCompute and
   * https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeCompute to retrieve
   * information for compute resources, including EC2 and Anywhere fleets. You can call this
   * operation in the following ways: To get information on all instances in a fleet's home Region,
   * specify the fleet ID. To get information on all instances in a fleet's remote location, specify
   * the fleet ID and location name. To get information on a specific instance in a fleet, specify
   * the fleet ID and instance ID. Use the pagination parameters to retrieve results as a set of
   * sequential pages. If successful, this operation returns Instance objects for each requested
   * instance, listed in no particular order. If you call this operation for an Anywhere fleet, you
   * receive an InvalidRequestException. L
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeInstancesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstances(
    request: AmazonGamelift.DescribeInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeInstancesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeInstancesError,
      },
      options,
    );
  }

  /**
   * Describe Matchmaking
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves one or more
   * matchmaking tickets. Use this operation to retrieve ticket information, including--after a
   * successful match is made--connection information for the resulting new game session. To request
   * matchmaking tickets, provide a list of up to 10 ticket IDs. If the request is successful, a
   * ticket object is returned for each requested ID that currently exists. This operation is not
   * designed to be continually called to track matchmaking ticket status. This practice can cause
   * you to exceed your API limit, which results in errors. Instead, as a best practice, set up an
   * Amazon Simple Notification Service to receive notifications, and provide the topic ARN in the
   * matchmaking configuration. Learn more Add FlexMatch to a game client Set Up FlexMatch event
   * notification
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeMatchmakingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMatchmaking(
    request: AmazonGamelift.DescribeMatchmakingRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeMatchmakingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMatchmaking"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeMatchmakingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeMatchmakingError,
      },
      options,
    );
  }

  /**
   * Describe Matchmaking Configurations
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves the details
   * of FlexMatch matchmaking configurations. This operation offers the following options: (1)
   * retrieve all matchmaking configurations, (2) retrieve configurations for a specified list, or
   * (3) retrieve all configurations that use a specified rule set name. When requesting multiple
   * items, use the pagination parameters to retrieve results as a set of sequential pages. If
   * successful, a configuration is returned for each requested name. When specifying a list of
   * names, only configurations that currently exist are returned. Learn more Setting up FlexMatch
   * matchmakers
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeMatchmakingConfigurationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMatchmakingConfigurations(
    request: AmazonGamelift.DescribeMatchmakingConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeMatchmakingConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMatchmakingConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeMatchmakingConfigurationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeMatchmakingConfigurationsError,
      },
      options,
    );
  }

  /**
   * Describe Matchmaking Rule Sets
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves the details
   * for FlexMatch matchmaking rule sets. You can request all existing rule sets for the Region, or
   * provide a list of one or more rule set names. When requesting multiple items, use the
   * pagination parameters to retrieve results as a set of sequential pages. If successful, a rule
   * set is returned for each requested name. Learn more Build a rule set
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeMatchmakingRuleSetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMatchmakingRuleSets(
    request: AmazonGamelift.DescribeMatchmakingRuleSetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeMatchmakingRuleSetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMatchmakingRuleSets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeMatchmakingRuleSetsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeMatchmakingRuleSetsError,
      },
      options,
    );
  }

  /**
   * Describe Player Sessions
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves properties
   * for one or more player sessions. This action can be used in the following ways: To retrieve a
   * specific player session, provide the player session ID only. To retrieve all player sessions in
   * a game session, provide the game session ID only. To retrieve all player sessions for a
   * specific player, provide a player ID only. To request player sessions, specify either a player
   * session ID, game session ID, or player ID. You can filter this request by player session
   * status. If you provide a specific PlayerSessionId or PlayerId, Amazon GameLift Servers ignores
   * the filter criteria. Use the pagination parameters to retrieve results as a set of sequential
   * pages. If successful, a PlayerSession object is returned for each session that matches the
   * request. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribePlayerSessionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePlayerSessions(
    request: AmazonGamelift.DescribePlayerSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribePlayerSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePlayerSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribePlayerSessionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribePlayerSessionsError,
      },
      options,
    );
  }

  /**
   * Describe Runtime Configuration
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves a fleet's runtime configuration
   * settings. The runtime configuration determines which server processes run, and how, on computes
   * in the fleet. For managed EC2 fleets, the runtime configuration describes server processes that
   * run on each fleet instance. You can update a fleet's runtime configuration at any time using
   * UpdateRuntimeConfiguration. To get the current runtime configuration for a fleet, provide the
   * fleet ID. If successful, a RuntimeConfiguration object is returned for the requested fleet. If
   * the requested fleet has been deleted, the result set is empty. Learn more Setting up Amazon
   * GameLift Servers fleets Running multiple processes on a fleet
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeRuntimeConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRuntimeConfiguration(
    request: AmazonGamelift.DescribeRuntimeConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeRuntimeConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRuntimeConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRuntimeConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeRuntimeConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Scaling Policies
   *
   * @remarks
   * This API works with the following fleet types: EC2, Container Retrieves all scaling policies
   * applied to a fleet. To get a fleet's scaling policies, specify the fleet ID. You can filter
   * this request by policy status, such as to retrieve only active scaling policies. Use the
   * pagination parameters to retrieve results as a set of sequential pages. If successful, set of
   * ScalingPolicy objects is returned for the fleet. A fleet may have all of its scaling policies
   * suspended. This operation does not affect the status of the scaling policies, which remains
   * ACTIVE.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeScalingPoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeScalingPolicies(
    request: AmazonGamelift.DescribeScalingPoliciesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeScalingPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeScalingPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeScalingPoliciesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeScalingPoliciesError,
      },
      options,
    );
  }

  /**
   * Describe Script
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves properties for a Realtime script.
   * To request a script record, specify the script ID. If successful, an object containing the
   * script properties is returned. Learn more Amazon GameLift Servers Amazon GameLift Servers
   * Realtime Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeScriptError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeScript(
    request: AmazonGamelift.DescribeScriptRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeScriptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeScript"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeScriptSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeScriptError,
      },
      options,
    );
  }

  /**
   * Describe Vpc Peering Authorizations
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves valid VPC peering authorizations
   * that are pending for the Amazon Web Services account. This operation returns all VPC peering
   * authorizations and requests for peering. This includes those initiated and received by this
   * account. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeVpcPeeringAuthorizationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcPeeringAuthorizations(
    request: AmazonGamelift.DescribeVpcPeeringAuthorizationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeVpcPeeringAuthorizationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeVpcPeeringAuthorizations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeVpcPeeringAuthorizationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeVpcPeeringAuthorizationsError,
      },
      options,
    );
  }

  /**
   * Describe Vpc Peering Connections
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves information on VPC peering
   * connections. Use this operation to get peering information for all fleets or for one specific
   * fleet ID. To retrieve connection information, call this operation from the Amazon Web Services
   * account that is used to manage the Amazon GameLift Servers fleets. Specify a fleet ID or leave
   * the parameter empty to retrieve all connection records. If successful, the retrieved
   * information includes both active and pending connections. Active connections identify the IpV4
   * CIDR block that the VPC uses to connect. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.DescribeVpcPeeringConnectionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcPeeringConnections(
    request: AmazonGamelift.DescribeVpcPeeringConnectionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.DescribeVpcPeeringConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeVpcPeeringConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeVpcPeeringConnectionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.DescribeVpcPeeringConnectionsError,
      },
      options,
    );
  }

  /**
   * Get Compute Access
   *
   * @remarks
   * This API works with the following fleet types: EC2, Container Requests authorization to
   * remotely connect to a hosting resource in a Amazon GameLift Servers managed fleet. This
   * operation is not used with Amazon GameLift Servers Anywhere fleets. Request options Provide the
   * fleet ID and compute name. The compute name varies depending on the type of fleet. For a
   * compute in a managed EC2 fleet, provide an instance ID. Each instance in the fleet is a
   * compute. For a compute in a managed container fleet, provide a compute name. In a container
   * fleet, each game server container group on a fleet instance is assigned a compute name. Results
   * If successful, this operation returns a set of temporary Amazon Web Services credentials,
   * including a two-part access key and a session token. With a managed EC2 fleet (where compute
   * type is EC2), use these credentials with Amazon EC2 Systems Manager (SSM) to start a session
   * with the compute. For more details, see Starting a session (CLI) in the Amazon EC2 Systems
   * Manager User Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.GetComputeAccessError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getComputeAccess(
    request: AmazonGamelift.GetComputeAccessRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.GetComputeAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetComputeAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetComputeAccessSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.GetComputeAccessError,
      },
      options,
    );
  }

  /**
   * Get Compute Auth Token
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Requests an
   * authentication token from Amazon GameLift Servers for a compute resource in an Amazon GameLift
   * Servers fleet. Game servers that are running on the compute use this token to communicate with
   * the Amazon GameLift Servers service, such as when calling the Amazon GameLift Servers server
   * SDK action InitSDK(). Authentication tokens are valid for a limited time span, so you need to
   * request a fresh token before the current token expires. Request options For managed EC2 fleets
   * (compute type EC2), auth token retrieval and refresh is handled automatically. All game servers
   * that are running on all fleet instances have access to a valid auth token. For Anywhere fleets
   * (compute type ANYWHERE), if you're using the Amazon GameLift Servers Agent, auth token
   * retrieval and refresh is handled automatically for any compute where the Agent is running. If
   * you're not using the Agent, create a mechanism to retrieve and refresh auth tokens for computes
   * that are running game server processes. Learn more Create an Anywhere fleet Test your
   * integration Server SDK reference guides (for version 5.x)
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.GetComputeAuthTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getComputeAuthToken(
    request: AmazonGamelift.GetComputeAuthTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.GetComputeAuthTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetComputeAuthToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetComputeAuthTokenSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.GetComputeAuthTokenError,
      },
      options,
    );
  }

  /**
   * Get Game Session Log Url
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves the location of stored game
   * session logs for a specified game session on Amazon GameLift Servers managed fleets. When a
   * game session is terminated, Amazon GameLift Servers automatically stores the logs in Amazon S3
   * and retains them for 14 days. Use this URL to download the logs. See the Amazon Web Services
   * Service Limits page for maximum log file sizes. Log files that exceed this limit are not saved.
   * All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.GetGameSessionLogUrlError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGameSessionLogUrl(
    request: AmazonGamelift.GetGameSessionLogUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.GetGameSessionLogUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetGameSessionLogUrl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetGameSessionLogUrlSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.GetGameSessionLogUrlError,
      },
      options,
    );
  }

  /**
   * Get Instance Access
   *
   * @remarks
   * This API works with the following fleet types: EC2 Requests authorization to remotely connect
   * to an instance in an Amazon GameLift Servers managed fleet. Use this operation to connect to
   * instances with game servers that use Amazon GameLift Servers server SDK 4.x or earlier. To
   * connect to instances with game servers that use server SDK 5.x or later, call
   * https://docs.aws.amazon.com/gamelift/latest/apireference/API_GetComputeAccess. To request
   * access to an instance, specify IDs for the instance and the fleet it belongs to. You can
   * retrieve instance IDs for a fleet by calling DescribeInstances with the fleet ID. If
   * successful, this operation returns an IP address and credentials. The returned credentials
   * match the operating system of the instance, as follows: For a Windows instance: returns a user
   * name and secret (password) for use with a Windows Remote Desktop client. For a Linux instance:
   * returns a user name and secret (RSA private key) for use with an SSH client. You must save the
   * secret to a .pem file. If you're using the CLI, see the example Get credentials for a Linux
   * instance for tips on automatically saving the secret to a .pem file. Learn more Remotely
   * connect to fleet instan
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.GetInstanceAccessError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstanceAccess(
    request: AmazonGamelift.GetInstanceAccessRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.GetInstanceAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstanceAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInstanceAccessSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.GetInstanceAccessError,
      },
      options,
    );
  }

  /**
   * List Aliases
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves all aliases
   * for this Amazon Web Services account. You can filter the result set by alias name and/or
   * routing strategy type. Use the pagination parameters to retrieve results in sequential pages.
   * Returned aliases are not listed in any particular order. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ListAliasesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAliases(
    request: AmazonGamelift.ListAliasesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ListAliasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAliases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAliasesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ListAliasesError,
      },
      options,
    );
  }

  /**
   * List Builds
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves build resources for all builds
   * associated with the Amazon Web Services account in use. You can limit results to builds that
   * are in a specific status by using the Status parameter. Use the pagination parameters to
   * retrieve results in Build resources are not listed in any particular order. Learn more Upload a
   * Custom Server Build All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ListBuildsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBuilds(
    request: AmazonGamelift.ListBuildsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ListBuildsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListBuilds"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListBuildsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ListBuildsError,
      },
      options,
    );
  }

  /**
   * List Compute
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves information
   * on the compute resources in an Amazon GameLift Servers fleet. Use the pagination parameters to
   * retrieve results in a set of sequential pages. Request options Retrieve a list of all computes
   * in a fleet. Specify a fleet ID. Retrieve a list of all computes in a specific fleet location.
   * Specify a fleet ID and location. Results If successful, this operation returns information on a
   * set of computes. Depending on the type of fleet, the result includes the following information:
   * For a managed EC2 fleet (compute type EC2), this operation returns information about the EC2
   * instance. Compute names are EC2 instance IDs. For an Anywhere fleet (compute type ANYWHERE),
   * this operation returns compute names and details from when the compute was registered with
   * RegisterCompute. This includes GameLiftServiceSdkEndpoint or GameLiftAgentEndpoint.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ListComputeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCompute(
    request: AmazonGamelift.ListComputeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ListComputeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCompute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListComputeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ListComputeError,
      },
      options,
    );
  }

  /**
   * List Fleets
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves a collection
   * of fleet resources in an Amazon Web Services Region. You can filter the result set to find only
   * those fleets that are deployed with a specific build or script. For fleets that have multiple
   * locations, this operation retrieves fleets based on their home Region only. You can use this
   * operation in the following ways: To get a list of all fleets in a Region, don't provide a build
   * or script identifier. To get a list of all fleets where a specific game build is deployed,
   * provide the build ID. To get a list of all Amazon GameLift Servers Realtime fleets with a
   * specific configuration script, provide the script ID. Use the pagination parameters to retrieve
   * results as a set of sequential pages. If successful, this operation returns a list of fleet IDs
   * that match the request parameters. A NextToken value is also returned if there are more result
   * pages to retrieve. Fleet IDs are returned in no particular order.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ListFleetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFleets(
    request: AmazonGamelift.ListFleetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ListFleetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFleets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFleetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ListFleetsError,
      },
      options,
    );
  }

  /**
   * List Game Server Groups
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Lists game server groups.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ListGameServerGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGameServerGroups(
    request: AmazonGamelift.ListGameServerGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ListGameServerGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListGameServerGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListGameServerGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ListGameServerGroupsError,
      },
      options,
    );
  }

  /**
   * List Game Servers
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Retrieves information on all game
   * servers that are currently active in a specified game server group. You can opt to sort the
   * list by game server age. Use the pagination parameters to retrieve results in a set of
   * sequential segments. Learn more Amazon GameLift Servers FleetIQ Guide
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ListGameServersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGameServers(
    request: AmazonGamelift.ListGameServersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ListGameServersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListGameServers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListGameServersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ListGameServersError,
      },
      options,
    );
  }

  /**
   * List Locations
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Lists all custom and
   * Amazon Web Services locations where Amazon GameLift Servers can host game servers. This
   * operation also returns UDP ping beacon information for locations, which you can use to measure
   * network latency between player devices and potential hosting locations. Learn more Service
   * locations
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ListLocationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLocations(
    request: AmazonGamelift.ListLocationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ListLocationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLocationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ListLocationsError,
      },
      options,
    );
  }

  /**
   * List Scripts
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves script records for all Realtime
   * scripts that are associated with the Amazon Web Services account in use. Learn more Amazon
   * GameLift Servers Amazon GameLift Servers Realtime Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ListScriptsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listScripts(
    request: AmazonGamelift.ListScriptsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ListScriptsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListScripts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListScriptsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ListScriptsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves all tags
   * assigned to a Amazon GameLift Servers resource. Use resource tags to organize Amazon Web
   * Services resources for a range of purposes. This operation handles the permissions necessary to
   * manage tags for Amazon GameLift Servers resources that support tagging. To list tags for a
   * resource, specify the unique ARN value for the resource. Learn more Tagging Amazon Web Services
   * Resources in the Amazon Web Services General Reference Amazon Web Services Tagging Strategies
   * Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ListTagsForResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: AmazonGamelift.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Retrieves all tags assigned to a Amazon GameLift Streams resource. To list tags for a resource,
   * specify the ARN value for the resource. Learn more Tagging Amazon Web Services Resources in the
   * Amazon Web Services General Reference Amazon Web Services Tagging Strategies
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ListTagsForResource2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource2(
    request: AmazonGamelift.ListTagsForResource2Request,
    options?: RequestOptions,
  ): ApiPromise<GameliftstreamsListTagsForResourceResponse, AmazonGamelift.ListTagsForResource2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: gameliftstreamsListTagsForResourceResponseSchema },
        errorFactory: AmazonGamelift.ListTagsForResource2Error,
      },
      options,
    );
  }

  /**
   * Put Scaling Policy
   *
   * @remarks
   * This API works with the following fleet types: EC2, Container Creates or updates a scaling
   * policy for a fleet. Scaling policies are used to automatically scale a fleet's hosting capacity
   * to meet player demand. An active scaling policy instructs Amazon GameLift Servers to track a
   * fleet metric and automatically change the fleet's capacity when a certain threshold is reached.
   * There are two types of scaling policies: target-based and rule-based. Use a target-based policy
   * to quickly and efficiently manage fleet scaling; this option is the most commonly used. Use
   * rule-based policies when you need to exert fine-grained control over auto-scaling. Fleets can
   * have multiple scaling policies of each type in force at the same time; you can have one
   * target-based policy, one or multiple rule-based scaling policies, or both. We recommend
   * caution, however, because multiple auto-scaling policies can have unintended consequences.
   * Learn more about how to work with auto-scaling in Set Up Fleet Automatic Scaling. Target-based
   * policy A target-based policy tracks a single metric: PercentAvailableGameSessions. This metric
   * tells us how much of a fleet's hosting capacity is ready to host game sessions but is
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.PutScalingPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putScalingPolicy(
    request: AmazonGamelift.PutScalingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.PutScalingPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutScalingPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutScalingPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.PutScalingPolicyError,
      },
      options,
    );
  }

  /**
   * Register Compute
   *
   * @remarks
   * This API works with the following fleet types: Anywhere Registers a compute resource in an
   * Amazon GameLift Servers Anywhere fleet. For an Anywhere fleet that's running the Amazon
   * GameLift Servers Agent, the Agent handles all compute registry tasks for you. For an Anywhere
   * fleet that doesn't use the Agent, call this operation to register fleet computes. To register a
   * compute, give the compute a name (must be unique within the fleet) and specify the compute
   * resource's DNS name or IP address. Provide a fleet ID and a fleet location to associate with
   * the compute being registered. You can optionally include the path to a TLS certificate on the
   * compute resource. If successful, this operation returns compute details, including an Amazon
   * GameLift Servers SDK endpoint or Agent endpoint. Game server processes running on the compute
   * can use this endpoint to communicate with the Amazon GameLift Servers service. Each server
   * process includes the SDK endpoint in its call to the Amazon GameLift Servers server SDK action
   * InitSDK(). To view compute details, call DescribeCompute with the compute name. Learn more
   * Create an Anywhere fleet Test your integration Server SDK reference guides (for version 5
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.RegisterComputeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerCompute(
    request: AmazonGamelift.RegisterComputeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.RegisterComputeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterCompute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRegisterComputeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.RegisterComputeError,
      },
      options,
    );
  }

  /**
   * Register Game Server
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Creates a new game server resource
   * and notifies Amazon GameLift Servers FleetIQ that the game server is ready to host gameplay and
   * players. This operation is called by a game server process that is running on an instance in a
   * game server group. Registering game servers enables Amazon GameLift Servers FleetIQ to track
   * available game servers and enables game clients and services to claim a game server for a new
   * game session. To register a game server, identify the game server group and instance where the
   * game server is running, and provide a unique identifier for the game server. You can also
   * include connection and game server data. Once a game server is successfully registered, it is
   * put in status AVAILABLE. A request to register a game server may fail if the instance it is
   * running on is in the process of shutting down as part of instance balancing or scale-down
   * activity. Learn more Amazon GameLift Servers FleetIQ Guide
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.RegisterGameServerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerGameServer(
    request: AmazonGamelift.RegisterGameServerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.RegisterGameServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterGameServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRegisterGameServerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.RegisterGameServerError,
      },
      options,
    );
  }

  /**
   * Request Upload Credentials
   *
   * @remarks
   * This API works with the following fleet types: EC2 Retrieves a fresh set of credentials for use
   * when uploading a new set of game build files to Amazon GameLift Servers's Amazon S3. This is
   * done as part of the build creation process; see CreateBuild. To request new credentials,
   * specify the build ID as returned with an initial CreateBuild request. If successful, a new set
   * of credentials are returned, along with the S3 storage location associated with the build ID.
   * Learn more Create a Build with Files in S3 All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.RequestUploadCredentialsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  requestUploadCredentials(
    request: AmazonGamelift.RequestUploadCredentialsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.RequestUploadCredentialsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RequestUploadCredentials"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRequestUploadCredentialsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.RequestUploadCredentialsError,
      },
      options,
    );
  }

  /**
   * Resolve Alias
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Attempts to retrieve a
   * fleet ID that is associated with an alias. Specify a unique alias identifier. If the alias has
   * a SIMPLE routing strategy, Amazon GameLift Servers returns a fleet ID. If the alias has a
   * TERMINAL routing strategy, the result is a TerminalRoutingStrategyException. Related actions
   * All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ResolveAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resolveAlias(
    request: AmazonGamelift.ResolveAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ResolveAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ResolveAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetResolveAliasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ResolveAliasError,
      },
      options,
    );
  }

  /**
   * Resume Game Server Group
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Reinstates activity on a game
   * server group after it has been suspended. A game server group might be suspended by the
   * SuspendGameServerGroup operation, or it might be suspended involuntarily due to a configuration
   * problem. In the second case, you can manually resume activity on the group once the
   * configuration problem has been resolved. Refer to the game server group status and status
   * reason for more information on why group activity is suspended. To resume activity, specify a
   * game server group ARN and the type of activity to be resumed. If successful, a GameServerGroup
   * object is returned showing that the resumed activity is no longer listed in SuspendedActions.
   * Learn more Amazon GameLift Servers FleetIQ Guide
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ResumeGameServerGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeGameServerGroup(
    request: AmazonGamelift.ResumeGameServerGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ResumeGameServerGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ResumeGameServerGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetResumeGameServerGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ResumeGameServerGroupError,
      },
      options,
    );
  }

  /**
   * Search Game Sessions
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Retrieves all active
   * game sessions that match a set of search criteria and sorts them into a specified order. This
   * operation is not designed to continually track game session status because that practice can
   * cause you to exceed your API limit and generate errors. Instead, configure an Amazon Simple
   * Notification Service (Amazon SNS) topic to receive notifications from a matchmaker or a game
   * session placement queue. When searching for game sessions, you specify exactly where you want
   * to search and provide a search filter expression, a sort expression, or both. A search request
   * can search only one fleet, but it can search all of a fleet's locations. This operation can be
   * used in the following ways: To search all game sessions that are currently running on all
   * locations in a fleet, provide a fleet or alias ID. This approach returns game sessions in the
   * fleet's home Region and all remote locations that fit the search criteria. To search all game
   * sessions that are currently running on a specific fleet location, provide a fleet or alias ID
   * and a location name. For location, you can specify a fleet's home Region or any
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.SearchGameSessionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchGameSessions(
    request: AmazonGamelift.SearchGameSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.SearchGameSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SearchGameSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSearchGameSessionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.SearchGameSessionsError,
      },
      options,
    );
  }

  /**
   * Start Fleet Actions
   *
   * @remarks
   * This API works with the following fleet types: EC2, Container Resumes certain types of activity
   * on fleet instances that were suspended with StopFleetActions. For multi-location fleets, fleet
   * actions are managed separately for each location. Currently, this operation is used to restart
   * a fleet's auto-scaling activity. This operation can be used in the following ways: To restart
   * actions on instances in the fleet's home Region, provide a fleet ID and the type of actions to
   * resume. To restart actions on instances in one of the fleet's remote locations, provide a fleet
   * ID, a location name, and the type of actions to resume. If successful, Amazon GameLift Servers
   * once again initiates scaling events as triggered by the fleet's scaling policies. If actions on
   * the fleet location were never stopped, this operation will have no effect. Learn more Setting
   * up Amazon GameLift Servers fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.StartFleetActionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startFleetActions(
    request: AmazonGamelift.StartFleetActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.StartFleetActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartFleetActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartFleetActionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.StartFleetActionsError,
      },
      options,
    );
  }

  /**
   * Start Game Session Placement
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Makes a request to
   * start a new game session using a game session queue. When processing a placement request,
   * Amazon GameLift Servers looks for the best possible available resource to host the game
   * session, based on how the queue is configured to prioritize factors such as resource cost,
   * latency, and location. After selecting an available resource, Amazon GameLift Servers prompts
   * the resource to start a game session. A placement request can include a list of players to
   * create a set of player sessions. The request can also include information to pass to the new
   * game session, such as to specify a game map or other options. Request options Use this
   * operation to make the following types of requests. Request a placement using the queue's
   * default prioritization process (see the default prioritization described in
   * PriorityConfiguration). Include these required parameters: GameSessionQueueName
   * MaximumPlayerSessionCount PlacementID Request a placement and prioritize based on latency.
   * Include these parameters: Required parameters GameSessionQueueName, MaximumPlayerSessionCount,
   * PlacementID. PlayerLatencies. Include a set
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.StartGameSessionPlacementError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startGameSessionPlacement(
    request: AmazonGamelift.StartGameSessionPlacementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.StartGameSessionPlacementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartGameSessionPlacement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartGameSessionPlacementSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.StartGameSessionPlacementError,
      },
      options,
    );
  }

  /**
   * Start Match Backfill
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Finds new players to
   * fill open slots in currently running game sessions. The backfill match process is essentially
   * identical to the process of forming new matches. Backfill requests use the same matchmaker that
   * was used to make the original match, and they provide matchmaking data for all players
   * currently in the game session. FlexMatch uses this information to select new players so that
   * the backfilled match continues to meet the original match requirements. When using FlexMatch
   * with Amazon GameLift Servers managed hosting, you can request a backfill match from a client
   * service by calling this operation with a GameSessions ID. You also have the option of making
   * backfill requests directly from your game server. In response to a request, FlexMatch creates
   * player sessions for the new players, updates the GameSession resource, and sends updated
   * matchmaking data to the game server. You can request a backfill match at any point after a game
   * session is started. Each game session can have only one active backfill request at a time; a
   * subsequent request automatically replaces the earlier request. When using FlexMatch as
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.StartMatchBackfillError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMatchBackfill(
    request: AmazonGamelift.StartMatchBackfillRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.StartMatchBackfillError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartMatchBackfill"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartMatchBackfillSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.StartMatchBackfillError,
      },
      options,
    );
  }

  /**
   * Start Matchmaking
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Uses FlexMatch to
   * create a game match for a group of players based on custom matchmaking rules. With games that
   * use Amazon GameLift Servers managed hosting, this operation also triggers Amazon GameLift
   * Servers to find hosting resources and start a new game session for the new match. Each
   * matchmaking request includes information on one or more players and specifies the FlexMatch
   * matchmaker to use. When a request is for multiple players, FlexMatch attempts to build a match
   * that includes all players in the request, placing them in the same team and finding additional
   * players as needed to fill the match. To start matchmaking, provide a unique ticket ID, specify
   * a matchmaking configuration, and include the players to be matched. You must also include any
   * player attributes that are required by the matchmaking configuration's rule set. If successful,
   * a matchmaking ticket is returned with status set to QUEUED. Track matchmaking events to respond
   * as needed and acquire game session connection information for successfully completed matches.
   * Ticket status updates are tracked using event notification through Amazon Simple N
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.StartMatchmakingError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMatchmaking(
    request: AmazonGamelift.StartMatchmakingRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.StartMatchmakingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartMatchmaking"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartMatchmakingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.StartMatchmakingError,
      },
      options,
    );
  }

  /**
   * Stop Fleet Actions
   *
   * @remarks
   * This API works with the following fleet types: EC2, Container Suspends certain types of
   * activity in a fleet location. Currently, this operation is used to stop auto-scaling activity.
   * For multi-location fleets, fleet actions are managed separately for each location. Stopping
   * fleet actions has several potential purposes. It allows you to temporarily stop auto-scaling
   * activity but retain your scaling policies for use in the future. For multi-location fleets, you
   * can set up fleet-wide auto-scaling, and then opt out of it for certain locations. This
   * operation can be used in the following ways: To stop actions on instances in the fleet's home
   * Region, provide a fleet ID and the type of actions to suspend. To stop actions on instances in
   * one of the fleet's remote locations, provide a fleet ID, a location name, and the type of
   * actions to suspend. If successful, Amazon GameLift Servers no longer initiates scaling events
   * except in response to manual changes using UpdateFleetCapacity. To restart fleet actions again,
   * call StartFleetActions. Learn more Setting up Amazon GameLift Servers Fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.StopFleetActionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopFleetActions(
    request: AmazonGamelift.StopFleetActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.StopFleetActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopFleetActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopFleetActionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.StopFleetActionsError,
      },
      options,
    );
  }

  /**
   * Stop Game Session Placement
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Cancels a game session
   * placement that's in PENDING status. To stop a placement, provide the placement ID value.
   * Results If successful, this operation removes the placement request from the queue and moves
   * the GameSessionPlacement to CANCELLED status. This operation results in an
   * InvalidRequestException (400) error if a game session has already been created for this
   * placement. You can clean up an unneeded game session by calling TerminateGameSession.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.StopGameSessionPlacementError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopGameSessionPlacement(
    request: AmazonGamelift.StopGameSessionPlacementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.StopGameSessionPlacementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopGameSessionPlacement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopGameSessionPlacementSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.StopGameSessionPlacementError,
      },
      options,
    );
  }

  /**
   * Stop Matchmaking
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Cancels a matchmaking
   * ticket or match backfill ticket that is currently being processed. To stop the matchmaking
   * operation, specify the ticket ID. If successful, work on the ticket is stopped, and the ticket
   * status is changed to CANCELLED. This call is also used to turn off automatic backfill for an
   * individual game session. This is for game sessions that are created with a matchmaking
   * configuration that has automatic backfill enabled. The ticket ID is included in the
   * MatchmakerData of an updated game session object, which is provided to the game server. If the
   * operation is successful, the service sends back an empty JSON struct with the HTTP 200 response
   * (not an empty HTTP body). Learn more Add FlexMatch to a game client
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.StopMatchmakingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopMatchmaking(
    request: AmazonGamelift.StopMatchmakingRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.StopMatchmakingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopMatchmaking"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopMatchmakingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.StopMatchmakingError,
      },
      options,
    );
  }

  /**
   * Suspend Game Server Group
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Temporarily stops activity on a
   * game server group without terminating instances or the game server group. You can restart
   * activity by calling ResumeGameServerGroup. You can suspend the following activity: Instance
   * type replacement - This activity evaluates the current game hosting viability of all Spot
   * instance types that are defined for the game server group. It updates the Auto Scaling group to
   * remove nonviable Spot Instance types, which have a higher chance of game server interruptions.
   * It then balances capacity across the remaining viable Spot Instance types. When this activity
   * is suspended, the Auto Scaling group continues with its current balance, regardless of
   * viability. Instance protection, utilization metrics, and capacity scaling activities continue
   * to be active. To suspend activity, specify a game server group ARN and the type of activity to
   * be suspended. If successful, a GameServerGroup object is returned showing that the activity is
   * listed in SuspendedActions. Learn more Amazon GameLift Servers FleetIQ Guide
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.SuspendGameServerGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  suspendGameServerGroup(
    request: AmazonGamelift.SuspendGameServerGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.SuspendGameServerGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SuspendGameServerGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSuspendGameServerGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.SuspendGameServerGroupError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Assigns a tag to an
   * Amazon GameLift Servers resource. You can use tags to organize resources, create IAM
   * permissions policies to manage access to groups of resources, customize Amazon Web Services
   * cost breakdowns, and more. This operation handles the permissions necessary to manage tags for
   * Amazon GameLift Servers resources that support tagging. To add a tag to a resource, specify the
   * unique ARN value for the resource and provide a tag list containing one or more tags. The
   * operation succeeds even if the list includes tags that are already assigned to the resource.
   * Learn more Tagging Amazon Web Services Resources in the Amazon Web Services General Reference
   * Amazon Web Services Tagging Strategies Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.TagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: AmazonGamelift.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.TagResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns one or more tags to a Amazon GameLift Streams resource. Use tags to organize Amazon Web
   * Services resources for a range of purposes. You can assign tags to the following Amazon
   * GameLift Streams resource types: Application StreamGroup Learn more Tagging Amazon Web Services
   * Resources in the Amazon Web Services General Reference Amazon Web Services Tagging Strategies
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.TagResource2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource2(
    request: AmazonGamelift.TagResource2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AmazonGamelift.TagResource2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AmazonGamelift.TagResource2Error,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Removes a tag assigned
   * to a Amazon GameLift Servers resource. You can use resource tags to organize Amazon Web
   * Services resources for a range of purposes. This operation handles the permissions necessary to
   * manage tags for Amazon GameLift Servers resources that support tagging. To remove a tag from a
   * resource, specify the unique ARN value for the resource and provide a string list containing
   * one or more tags to remove. This operation succeeds even if the list includes tags that aren't
   * assigned to the resource. Learn more Tagging Amazon Web Services Resources in the Amazon Web
   * Services General Reference Amazon Web Services Tagging Strategies Related actions All APIs by
   * task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: AmazonGamelift.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from a Amazon GameLift Streams resource. To remove tags, specify the
   * Amazon GameLift Streams resource and a list of one or more tags to remove.
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UntagResource2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource2(
    request: AmazonGamelift.UntagResource2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AmazonGamelift.UntagResource2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AmazonGamelift.UntagResource2Error,
      },
      options,
    );
  }

  /**
   * Update Alias
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Updates properties for
   * an alias. Specify the unique identifier of the alias to be updated and the new property values.
   * When reassigning an alias to a new fleet, provide an updated routing strategy. If successful,
   * the updated alias record is returned. Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAlias(
    request: AmazonGamelift.UpdateAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateAliasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateAliasError,
      },
      options,
    );
  }

  /**
   * Update Build
   *
   * @remarks
   * This API works with the following fleet types: EC2 Updates metadata in a build resource,
   * including the build name and version. To update the metadata, specify the build ID to update
   * and provide the new values. If successful, a build object containing the updated metadata is
   * returned. Learn more Upload a Custom Server Build All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateBuildError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBuild(
    request: AmazonGamelift.UpdateBuildRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateBuildError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateBuild"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateBuildSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateBuildError,
      },
      options,
    );
  }

  /**
   * Update Fleet Attributes
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere Updates a fleet's mutable
   * attributes, such as game session protection and resource creation limits. To update fleet
   * attributes, specify the fleet ID and the property values that you want to change. If
   * successful, Amazon GameLift Servers returns the identifiers for the updated fleet. A managed
   * fleet's runtime environment, which depends on the fleet's Amazon Machine Image (AMI) version,
   * can't be updated. You must create a new fleet. As a best practice, we recommend replacing your
   * managed fleets every 30 days to maintain a secure and up-to-date runtime environment for your
   * hosted game servers. For guidance, see Security best practices for Amazon GameLift Servers.
   * Learn more Setting up Amazon GameLift Servers fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateFleetAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFleetAttributes(
    request: AmazonGamelift.UpdateFleetAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateFleetAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFleetAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateFleetAttributesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateFleetAttributesError,
      },
      options,
    );
  }

  /**
   * Update Fleet Capacity
   *
   * @remarks
   * This API works with the following fleet types: EC2, Container Updates capacity settings for a
   * managed EC2 fleet or managed container fleet. For these fleets, you adjust capacity by changing
   * the number of instances in the fleet. Fleet capacity determines the number of game sessions and
   * players that the fleet can host based on its configuration. For fleets with multiple locations,
   * use this operation to manage capacity settings in each location individually. Minimum/maximum
   * size: Set hard limits on the number of Amazon EC2 instances allowed. If Amazon GameLift Servers
   * receives a request--either through manual update or automatic scaling--it won't change the
   * capacity to a value outside of this range. Desired capacity: As an alternative to automatic
   * scaling, manually set the number of Amazon EC2 instances to be maintained. Before changing a
   * fleet's desired capacity, check the maximum capacity of the fleet's Amazon EC2 instance type by
   * calling DescribeEC2InstanceLimits. To update capacity for a fleet's home Region, or if the
   * fleet has no remote locations, omit the Location parameter. The fleet must be in ACTIVE status.
   * To update capacity for a fleet's remote location, set the Location pa
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateFleetCapacityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFleetCapacity(
    request: AmazonGamelift.UpdateFleetCapacityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateFleetCapacityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFleetCapacity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateFleetCapacitySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateFleetCapacityError,
      },
      options,
    );
  }

  /**
   * Update Fleet Port Settings
   *
   * @remarks
   * This API works with the following fleet types: EC2 Updates permissions that allow inbound
   * traffic to connect to game sessions in the fleet. To update settings, specify the fleet ID to
   * be updated and specify the changes to be made. List the permissions you want to add in
   * InboundPermissionAuthorizations, and permissions you want to remove in
   * InboundPermissionRevocations. Permissions to be removed must match existing fleet permissions.
   * If successful, the fleet identifiers for the updated fleet are returned. For fleets with remote
   * locations, port setting updates can take time to propagate across all locations. You can check
   * the status of updates in each location by calling DescribeFleetPortSettings with a location
   * name. Learn more Setting up Amazon GameLift Servers fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateFleetPortSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFleetPortSettings(
    request: AmazonGamelift.UpdateFleetPortSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateFleetPortSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFleetPortSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateFleetPortSettingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateFleetPortSettingsError,
      },
      options,
    );
  }

  /**
   * Update Game Server
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Updates information about a
   * registered game server to help Amazon GameLift Servers FleetIQ track game server availability.
   * This operation is called by a game server process that is running on an instance in a game
   * server group. Use this operation to update the following types of game server information. You
   * can make all three types of updates in the same request: To update the game server's
   * utilization status from AVAILABLE (when the game server is available to be claimed) to UTILIZED
   * (when the game server is currently hosting games). Identify the game server and game server
   * group and specify the new utilization status. You can't change the status from UTILIZED to
   * AVAILABLE . To report health status, identify the game server and game server group and set
   * health check to HEALTHY. If a game server does not report health status for a certain length of
   * time, the game server is no longer considered healthy. As a result, it will be eventually
   * deregistered from the game server group to avoid affecting utilization metrics. The best
   * practice is to report health every 60 seconds. To change game server metadata, provide updated
   * game
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateGameServerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGameServer(
    request: AmazonGamelift.UpdateGameServerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateGameServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateGameServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateGameServerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateGameServerError,
      },
      options,
    );
  }

  /**
   * Update Game Server Group
   *
   * @remarks
   * This API works with the following fleet types: EC2 (FleetIQ) Updates Amazon GameLift Servers
   * FleetIQ-specific properties for a game server group. Many Auto Scaling group properties are
   * updated on the Auto Scaling group directly, including the launch template, Auto Scaling
   * policies, and maximum/minimum/desired instance counts. To update the game server group, specify
   * the game server group ID and provide the updated values. Before applying the updates, the new
   * values are validated to ensure that Amazon GameLift Servers FleetIQ can continue to perform
   * instance balancing activity. If successful, a GameServerGroup object is returned. Target
   * tracking Auto Scaling policies on the Auto Scaling group cannot be updated through the Amazon
   * Web Services Management Console. Instead, use the Amazon Elastic Compute Cloud Auto Scaling
   * PutScalingPolicy API action to update these policies. Learn more Amazon GameLift Servers
   * FleetIQ Guide
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateGameServerGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGameServerGroup(
    request: AmazonGamelift.UpdateGameServerGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateGameServerGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateGameServerGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateGameServerGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateGameServerGroupError,
      },
      options,
    );
  }

  /**
   * Update Game Session
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Updates the mutable
   * properties of a game session. To update a game session, specify the game session ID and the
   * values you want to change. If successful, the updated GameSession object is returned. All APIs
   * by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateGameSessionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGameSession(
    request: AmazonGamelift.UpdateGameSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateGameSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateGameSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateGameSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateGameSessionError,
      },
      options,
    );
  }

  /**
   * Update Game Session Queue
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Updates the
   * configuration of a game session queue, which determines how the queue processes new game
   * session requests. To update settings, specify the queue name to be updated and provide the new
   * settings. When updating destinations, provide a complete list of destinations. Learn more Using
   * Multi-Region Queues
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateGameSessionQueueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGameSessionQueue(
    request: AmazonGamelift.UpdateGameSessionQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateGameSessionQueueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateGameSessionQueue"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateGameSessionQueueSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateGameSessionQueueError,
      },
      options,
    );
  }

  /**
   * Update Matchmaking Configuration
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Updates settings for a
   * FlexMatch matchmaking configuration. These changes affect all matches and game sessions that
   * are created after the update. To update settings, specify the configuration name to be updated
   * and provide the new settings. Learn more Design a FlexMatch matchmaker
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateMatchmakingConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMatchmakingConfiguration(
    request: AmazonGamelift.UpdateMatchmakingConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateMatchmakingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateMatchmakingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateMatchmakingConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateMatchmakingConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Runtime Configuration
   *
   * @remarks
   * This API works with the following fleet types: EC2 Updates the runtime configuration for the
   * specified fleet. The runtime configuration tells Amazon GameLift Servers how to launch server
   * processes on computes in managed EC2 and Anywhere fleets. You can update a fleet's runtime
   * configuration at any time after the fleet is created; it does not need to be in ACTIVE status.
   * To update runtime configuration, specify the fleet ID and provide a RuntimeConfiguration with
   * an updated set of server process configurations. If successful, the fleet's runtime
   * configuration settings are updated. Fleet computes that run game server processes regularly
   * check for and receive updated runtime configurations. The computes immediately take action to
   * comply with the new configuration by launching new server processes or by not replacing
   * existing processes when they shut down. Updating a fleet's runtime configuration never affects
   * existing server processes. Learn more Setting up Amazon GameLift Servers fleets
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateRuntimeConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRuntimeConfiguration(
    request: AmazonGamelift.UpdateRuntimeConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateRuntimeConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRuntimeConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateRuntimeConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateRuntimeConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Script
   *
   * @remarks
   * This API works with the following fleet types: EC2 Updates Realtime script metadata and
   * content. To update script metadata, specify the script ID and provide updated name and/or
   * version values. To update script content, provide an updated zip file by pointing to either a
   * local file or an Amazon S3 bucket location. You can use either method regardless of how the
   * original script was uploaded. Use the Version parameter to track updates to the script. If the
   * call is successful, the updated metadata is stored in the script record and a revised script is
   * uploaded to the Amazon GameLift Servers service. Once the script is updated and acquired by a
   * fleet instance, the new version is used for all new game sessions. Learn more Amazon GameLift
   * Servers Amazon GameLift Servers Realtime Related actions All APIs by task
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.UpdateScriptError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateScript(
    request: AmazonGamelift.UpdateScriptRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.UpdateScriptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateScript"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateScriptSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.UpdateScriptError,
      },
      options,
    );
  }

  /**
   * Validate Matchmaking Rule Set
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Validates the syntax of
   * a matchmaking rule or rule set. This operation checks that the rule set is using syntactically
   * correct JSON and that it conforms to allowed property expressions. To validate syntax, provide
   * a rule set JSON string. Learn more Build a rule set
   *
   * @returns Success
   *
   * @throws {@link AmazonGamelift.ValidateMatchmakingRuleSetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  validateMatchmakingRuleSet(
    request: AmazonGamelift.ValidateMatchmakingRuleSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonGamelift.ValidateMatchmakingRuleSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ValidateMatchmakingRuleSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetValidateMatchmakingRuleSetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonGamelift.ValidateMatchmakingRuleSetError,
      },
      options,
    );
  }
}

export namespace AmazonGamelift {
  export type AcceptMatchRequest = {
    xAmzTarget: XAmzTarget;
  };

  export class AcceptMatchError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AcceptMatchError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ClaimGameServerRequest = {
    xAmzTarget: XAmzTargetClaimGameServer;
  };

  export class ClaimGameServerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ClaimGameServerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateAliasRequest = {
    xAmzTarget: XAmzTargetCreateAlias;
  };

  export class CreateAliasError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAliasError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateBuildRequest = {
    xAmzTarget: XAmzTargetCreateBuild;
  };

  export class CreateBuildError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateBuildError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateFleetRequest = {
    xAmzTarget: XAmzTargetCreateFleet;
  };

  export class CreateFleetError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateFleetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateFleetLocationsRequest = {
    xAmzTarget: XAmzTargetCreateFleetLocations;
  };

  export class CreateFleetLocationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateFleetLocationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateGameServerGroupRequest = {
    xAmzTarget: XAmzTargetCreateGameServerGroup;
  };

  export class CreateGameServerGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateGameServerGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateGameSessionRequest = {
    xAmzTarget: XAmzTargetCreateGameSession;
  };

  export class CreateGameSessionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateGameSessionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateGameSessionQueueRequest = {
    xAmzTarget: XAmzTargetCreateGameSessionQueue;
  };

  export class CreateGameSessionQueueError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateGameSessionQueueError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateLocationRequest = {
    xAmzTarget: XAmzTargetCreateLocation;
  };

  export class CreateLocationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLocationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateMatchmakingConfigurationRequest = {
    xAmzTarget: XAmzTargetCreateMatchmakingConfiguration;
  };

  export class CreateMatchmakingConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateMatchmakingConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateMatchmakingRuleSetRequest = {
    xAmzTarget: XAmzTargetCreateMatchmakingRuleSet;
  };

  export class CreateMatchmakingRuleSetError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateMatchmakingRuleSetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreatePlayerSessionRequest = {
    xAmzTarget: XAmzTargetCreatePlayerSession;
  };

  export class CreatePlayerSessionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePlayerSessionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreatePlayerSessionsRequest = {
    xAmzTarget: XAmzTargetCreatePlayerSessions;
  };

  export class CreatePlayerSessionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePlayerSessionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateScriptRequest = {
    xAmzTarget: XAmzTargetCreateScript;
  };

  export class CreateScriptError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateScriptError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateVpcPeeringAuthorizationRequest = {
    xAmzTarget: XAmzTargetCreateVpcPeeringAuthorization;
  };

  export class CreateVpcPeeringAuthorizationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateVpcPeeringAuthorizationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateVpcPeeringConnectionRequest = {
    xAmzTarget: XAmzTargetCreateVpcPeeringConnection;
  };

  export class CreateVpcPeeringConnectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateVpcPeeringConnectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAliasRequest = {
    xAmzTarget: XAmzTargetDeleteAlias;
  };

  export class DeleteAliasError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAliasError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBuildRequest = {
    xAmzTarget: XAmzTargetDeleteBuild;
  };

  export class DeleteBuildError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBuildError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFleetRequest = {
    xAmzTarget: XAmzTargetDeleteFleet;
  };

  export class DeleteFleetError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFleetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFleetLocationsRequest = {
    xAmzTarget: XAmzTargetDeleteFleetLocations;
  };

  export class DeleteFleetLocationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFleetLocationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGameServerGroupRequest = {
    xAmzTarget: XAmzTargetDeleteGameServerGroup;
  };

  export class DeleteGameServerGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGameServerGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGameSessionQueueRequest = {
    xAmzTarget: XAmzTargetDeleteGameSessionQueue;
  };

  export class DeleteGameSessionQueueError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGameSessionQueueError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLocationRequest = {
    xAmzTarget: XAmzTargetDeleteLocation;
  };

  export class DeleteLocationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLocationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteMatchmakingConfigurationRequest = {
    xAmzTarget: XAmzTargetDeleteMatchmakingConfiguration;
  };

  export class DeleteMatchmakingConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMatchmakingConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteMatchmakingRuleSetRequest = {
    xAmzTarget: XAmzTargetDeleteMatchmakingRuleSet;
  };

  export class DeleteMatchmakingRuleSetError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMatchmakingRuleSetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteScalingPolicyRequest = {
    xAmzTarget: XAmzTargetDeleteScalingPolicy;
  };

  export class DeleteScalingPolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScalingPolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteScriptRequest = {
    xAmzTarget: XAmzTargetDeleteScript;
  };

  export class DeleteScriptError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScriptError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteVpcPeeringAuthorizationRequest = {
    xAmzTarget: XAmzTargetDeleteVpcPeeringAuthorization;
  };

  export class DeleteVpcPeeringAuthorizationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVpcPeeringAuthorizationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteVpcPeeringConnectionRequest = {
    xAmzTarget: XAmzTargetDeleteVpcPeeringConnection;
  };

  export class DeleteVpcPeeringConnectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVpcPeeringConnectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeregisterComputeRequest = {
    xAmzTarget: XAmzTargetDeregisterCompute;
  };

  export class DeregisterComputeError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterComputeError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeregisterGameServerRequest = {
    xAmzTarget: XAmzTargetDeregisterGameServer;
  };

  export class DeregisterGameServerError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterGameServerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAliasRequest = {
    xAmzTarget: XAmzTargetDescribeAlias;
  };

  export class DescribeAliasError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAliasError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBuildRequest = {
    xAmzTarget: XAmzTargetDescribeBuild;
  };

  export class DescribeBuildError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBuildError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeComputeRequest = {
    xAmzTarget: XAmzTargetDescribeCompute;
  };

  export class DescribeComputeError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeComputeError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEc2InstanceLimitsRequest = {
    xAmzTarget: XAmzTargetDescribeEc2InstanceLimits;
  };

  export class DescribeEc2InstanceLimitsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEc2InstanceLimitsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetAttributesRequest = {
    xAmzTarget: XAmzTargetDescribeFleetAttributes;
  };

  export class DescribeFleetAttributesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetAttributesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetCapacityRequest = {
    xAmzTarget: XAmzTargetDescribeFleetCapacity;
  };

  export class DescribeFleetCapacityError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetCapacityError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetEventsRequest = {
    xAmzTarget: XAmzTargetDescribeFleetEvents;
  };

  export class DescribeFleetEventsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetEventsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetLocationAttributesRequest = {
    xAmzTarget: XAmzTargetDescribeFleetLocationAttributes;
  };

  export class DescribeFleetLocationAttributesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetLocationAttributesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetLocationCapacityRequest = {
    xAmzTarget: XAmzTargetDescribeFleetLocationCapacity;
  };

  export class DescribeFleetLocationCapacityError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetLocationCapacityError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetLocationUtilizationRequest = {
    xAmzTarget: XAmzTargetDescribeFleetLocationUtilization;
  };

  export class DescribeFleetLocationUtilizationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetLocationUtilizationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetPortSettingsRequest = {
    xAmzTarget: XAmzTargetDescribeFleetPortSettings;
  };

  export class DescribeFleetPortSettingsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetPortSettingsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetUtilizationRequest = {
    xAmzTarget: XAmzTargetDescribeFleetUtilization;
  };

  export class DescribeFleetUtilizationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetUtilizationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGameServerRequest = {
    xAmzTarget: XAmzTargetDescribeGameServer;
  };

  export class DescribeGameServerError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGameServerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGameServerGroupRequest = {
    xAmzTarget: XAmzTargetDescribeGameServerGroup;
  };

  export class DescribeGameServerGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGameServerGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGameServerInstancesRequest = {
    xAmzTarget: XAmzTargetDescribeGameServerInstances;
  };

  export class DescribeGameServerInstancesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGameServerInstancesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGameSessionDetailsRequest = {
    xAmzTarget: XAmzTargetDescribeGameSessionDetails;
  };

  export class DescribeGameSessionDetailsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGameSessionDetailsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGameSessionPlacementRequest = {
    xAmzTarget: XAmzTargetDescribeGameSessionPlacement;
  };

  export class DescribeGameSessionPlacementError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGameSessionPlacementError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGameSessionQueuesRequest = {
    xAmzTarget: XAmzTargetDescribeGameSessionQueues;
  };

  export class DescribeGameSessionQueuesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGameSessionQueuesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGameSessionsRequest = {
    xAmzTarget: XAmzTargetDescribeGameSessions;
  };

  export class DescribeGameSessionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGameSessionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeInstancesRequest = {
    xAmzTarget: XAmzTargetDescribeInstances;
  };

  export class DescribeInstancesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInstancesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMatchmakingRequest = {
    xAmzTarget: XAmzTargetDescribeMatchmaking;
  };

  export class DescribeMatchmakingError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMatchmakingError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMatchmakingConfigurationsRequest = {
    xAmzTarget: XAmzTargetDescribeMatchmakingConfigurations;
  };

  export class DescribeMatchmakingConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMatchmakingConfigurationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMatchmakingRuleSetsRequest = {
    xAmzTarget: XAmzTargetDescribeMatchmakingRuleSets;
  };

  export class DescribeMatchmakingRuleSetsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMatchmakingRuleSetsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribePlayerSessionsRequest = {
    xAmzTarget: XAmzTargetDescribePlayerSessions;
  };

  export class DescribePlayerSessionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePlayerSessionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRuntimeConfigurationRequest = {
    xAmzTarget: XAmzTargetDescribeRuntimeConfiguration;
  };

  export class DescribeRuntimeConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRuntimeConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeScalingPoliciesRequest = {
    xAmzTarget: XAmzTargetDescribeScalingPolicies;
  };

  export class DescribeScalingPoliciesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScalingPoliciesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeScriptRequest = {
    xAmzTarget: XAmzTargetDescribeScript;
  };

  export class DescribeScriptError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScriptError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeVpcPeeringAuthorizationsRequest = {
    xAmzTarget: XAmzTargetDescribeVpcPeeringAuthorizations;
  };

  export class DescribeVpcPeeringAuthorizationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeVpcPeeringAuthorizationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeVpcPeeringConnectionsRequest = {
    xAmzTarget: XAmzTargetDescribeVpcPeeringConnections;
  };

  export class DescribeVpcPeeringConnectionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeVpcPeeringConnectionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetComputeAccessRequest = {
    xAmzTarget: XAmzTargetGetComputeAccess;
  };

  export class GetComputeAccessError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetComputeAccessError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetComputeAuthTokenRequest = {
    xAmzTarget: XAmzTargetGetComputeAuthToken;
  };

  export class GetComputeAuthTokenError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetComputeAuthTokenError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetGameSessionLogUrlRequest = {
    xAmzTarget: XAmzTargetGetGameSessionLogUrl;
  };

  export class GetGameSessionLogUrlError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetGameSessionLogUrlError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetInstanceAccessRequest = {
    xAmzTarget: XAmzTargetGetInstanceAccess;
  };

  export class GetInstanceAccessError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceAccessError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAliasesRequest = {
    xAmzTarget: XAmzTargetListAliases;
  };

  export class ListAliasesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAliasesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListBuildsRequest = {
    xAmzTarget: XAmzTargetListBuilds;
  };

  export class ListBuildsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListBuildsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListComputeRequest = {
    xAmzTarget: XAmzTargetListCompute;
  };

  export class ListComputeError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListComputeError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFleetsRequest = {
    xAmzTarget: XAmzTargetListFleets;
  };

  export class ListFleetsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListFleetsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListGameServerGroupsRequest = {
    xAmzTarget: XAmzTargetListGameServerGroups;
  };

  export class ListGameServerGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListGameServerGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListGameServersRequest = {
    xAmzTarget: XAmzTargetListGameServers;
  };

  export class ListGameServersError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListGameServersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListLocationsRequest = {
    xAmzTarget: XAmzTargetListLocations;
  };

  export class ListLocationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListLocationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListScriptsRequest = {
    xAmzTarget: XAmzTargetListScripts;
  };

  export class ListScriptsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListScriptsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResource2Request = {
    /**
     * The Amazon Resource Name (ARN) that you want to retrieve tags for. To get an Amazon GameLift
     * Streams resource ARN, call a List or Get operation for the resource.
     */
    resourceArn: string;
  };

  export class ListTagsForResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResource2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PutScalingPolicyRequest = {
    xAmzTarget: XAmzTargetPutScalingPolicy;
  };

  export class PutScalingPolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutScalingPolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RegisterComputeRequest = {
    xAmzTarget: XAmzTargetRegisterCompute;
  };

  export class RegisterComputeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RegisterComputeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RegisterGameServerRequest = {
    xAmzTarget: XAmzTargetRegisterGameServer;
  };

  export class RegisterGameServerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RegisterGameServerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RequestUploadCredentialsRequest = {
    xAmzTarget: XAmzTargetRequestUploadCredentials;
  };

  export class RequestUploadCredentialsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RequestUploadCredentialsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ResolveAliasRequest = {
    xAmzTarget: XAmzTargetResolveAlias;
  };

  export class ResolveAliasError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ResolveAliasError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ResumeGameServerGroupRequest = {
    xAmzTarget: XAmzTargetResumeGameServerGroup;
  };

  export class ResumeGameServerGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ResumeGameServerGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SearchGameSessionsRequest = {
    xAmzTarget: XAmzTargetSearchGameSessions;
  };

  export class SearchGameSessionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SearchGameSessionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartFleetActionsRequest = {
    xAmzTarget: XAmzTargetStartFleetActions;
  };

  export class StartFleetActionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartFleetActionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartGameSessionPlacementRequest = {
    xAmzTarget: XAmzTargetStartGameSessionPlacement;
  };

  export class StartGameSessionPlacementError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartGameSessionPlacementError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartMatchBackfillRequest = {
    xAmzTarget: XAmzTargetStartMatchBackfill;
  };

  export class StartMatchBackfillError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartMatchBackfillError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartMatchmakingRequest = {
    xAmzTarget: XAmzTargetStartMatchmaking;
  };

  export class StartMatchmakingError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartMatchmakingError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopFleetActionsRequest = {
    xAmzTarget: XAmzTargetStopFleetActions;
  };

  export class StopFleetActionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopFleetActionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopGameSessionPlacementRequest = {
    xAmzTarget: XAmzTargetStopGameSessionPlacement;
  };

  export class StopGameSessionPlacementError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopGameSessionPlacementError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopMatchmakingRequest = {
    xAmzTarget: XAmzTargetStopMatchmaking;
  };

  export class StopMatchmakingError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopMatchmakingError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SuspendGameServerGroupRequest = {
    xAmzTarget: XAmzTargetSuspendGameServerGroup;
  };

  export class SuspendGameServerGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SuspendGameServerGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResource2Request = {
    /**
     * The Amazon Resource Name (ARN) of the Amazon GameLift Streams resource that you want to apply
     * tags to.
     */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResource2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResource2Request = {
    /**
     * The Amazon Resource Name (ARN) of the Amazon GameLift Streams resource that you want to
     * remove tags from.
     */
    resourceArn: string;
    /** A list of tag keys to remove from the specified Amazon GameLift Streams resource. */
    tagKeys: string[];
  };

  export class UntagResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResource2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateAliasRequest = {
    xAmzTarget: XAmzTargetUpdateAlias;
  };

  export class UpdateAliasError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAliasError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateBuildRequest = {
    xAmzTarget: XAmzTargetUpdateBuild;
  };

  export class UpdateBuildError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBuildError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFleetAttributesRequest = {
    xAmzTarget: XAmzTargetUpdateFleetAttributes;
  };

  export class UpdateFleetAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFleetAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFleetCapacityRequest = {
    xAmzTarget: XAmzTargetUpdateFleetCapacity;
  };

  export class UpdateFleetCapacityError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFleetCapacityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFleetPortSettingsRequest = {
    xAmzTarget: XAmzTargetUpdateFleetPortSettings;
  };

  export class UpdateFleetPortSettingsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFleetPortSettingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateGameServerRequest = {
    xAmzTarget: XAmzTargetUpdateGameServer;
  };

  export class UpdateGameServerError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGameServerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateGameServerGroupRequest = {
    xAmzTarget: XAmzTargetUpdateGameServerGroup;
  };

  export class UpdateGameServerGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGameServerGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateGameSessionRequest = {
    xAmzTarget: XAmzTargetUpdateGameSession;
  };

  export class UpdateGameSessionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGameSessionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateGameSessionQueueRequest = {
    xAmzTarget: XAmzTargetUpdateGameSessionQueue;
  };

  export class UpdateGameSessionQueueError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGameSessionQueueError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateMatchmakingConfigurationRequest = {
    xAmzTarget: XAmzTargetUpdateMatchmakingConfiguration;
  };

  export class UpdateMatchmakingConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMatchmakingConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRuntimeConfigurationRequest = {
    xAmzTarget: XAmzTargetUpdateRuntimeConfiguration;
  };

  export class UpdateRuntimeConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRuntimeConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateScriptRequest = {
    xAmzTarget: XAmzTargetUpdateScript;
  };

  export class UpdateScriptError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateScriptError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ValidateMatchmakingRuleSetRequest = {
    xAmzTarget: XAmzTargetValidateMatchmakingRuleSet;
  };

  export class ValidateMatchmakingRuleSetError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ValidateMatchmakingRuleSetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
