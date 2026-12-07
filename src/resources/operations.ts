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
  addStreamGroupLocationsOutputSchema,
  type AddStreamGroupLocationsOutput,
} from "../models/add-stream-group-locations-output.js";
import {
  associateApplicationsOutputSchema,
  type AssociateApplicationsOutput,
} from "../models/associate-applications-output.js";
import {
  createStreamSessionAdminShellOutputSchema,
  type CreateStreamSessionAdminShellOutput,
} from "../models/create-stream-session-admin-shell-output.js";
import {
  createStreamSessionConnectionOutputSchema,
  type CreateStreamSessionConnectionOutput,
} from "../models/create-stream-session-connection-output.js";
import {
  disassociateApplicationsOutputSchema,
  type DisassociateApplicationsOutput,
} from "../models/disassociate-applications-output.js";
import {
  gameliftstreamsConflictExceptionSchema,
  type GameliftstreamsConflictException,
} from "../models/gameliftstreams-conflict-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listApplicationShaderCachesOutputSchema,
  type ListApplicationShaderCachesOutput,
} from "../models/list-application-shader-caches-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  streamSessionAccessNotReadyExceptionSchema,
  type StreamSessionAccessNotReadyException,
} from "../models/stream-session-access-not-ready-exception.js";
import {
  streamgroupsAssociationsRequestSchema,
  type StreamgroupsAssociationsRequest,
} from "../models/streamgroups-associations-request.js";
import {
  streamgroupsDisassociationsRequestSchema,
  type StreamgroupsDisassociationsRequest,
} from "../models/streamgroups-disassociations-request.js";
import {
  streamgroupsLocationsRequestSchema,
  type StreamgroupsLocationsRequest,
} from "../models/streamgroups-locations-request.js";
import {
  streamgroupsStreamsessionsConnectionsRequestSchema,
  type StreamgroupsStreamsessionsConnectionsRequest,
} from "../models/streamgroups-streamsessions-connections-request.js";
import {
  streamgroupsStreamsessionsExportfilesRequestSchema,
  type StreamgroupsStreamsessionsExportfilesRequest,
} from "../models/streamgroups-streamsessions-exportfiles-request.js";
import {
  streamgroupsStreamurlsRevokeRequestSchema,
  type StreamgroupsStreamurlsRevokeRequest,
} from "../models/streamgroups-streamurls-revoke-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetClaimGameServerSchema,
  type XAmzTargetClaimGameServer,
} from "../models/xamz-target-claim-game-server.js";
import {
  xAmzTargetDescribeContainerGroupPortMappingsSchema,
  type XAmzTargetDescribeContainerGroupPortMappings,
} from "../models/xamz-target-describe-container-group-port-mappings.js";
import {
  xAmzTargetDescribeFleetDeploymentSchema,
  type XAmzTargetDescribeFleetDeployment,
} from "../models/xamz-target-describe-fleet-deployment.js";
import {
  xAmzTargetGetPlayerConnectionDetailsSchema,
  type XAmzTargetGetPlayerConnectionDetails,
} from "../models/xamz-target-get-player-connection-details.js";
import {
  xAmzTargetListContainerGroupDefinitionVersionsSchema,
  type XAmzTargetListContainerGroupDefinitionVersions,
} from "../models/xamz-target-list-container-group-definition-versions.js";
import {
  xAmzTargetListFleetDeploymentsSchema,
  type XAmzTargetListFleetDeployments,
} from "../models/xamz-target-list-fleet-deployments.js";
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
  xAmzTargetSuspendGameServerGroupSchema,
  type XAmzTargetSuspendGameServerGroup,
} from "../models/xamz-target-suspend-game-server-group.js";
import {
  xAmzTargetTerminateGameSessionSchema,
  type XAmzTargetTerminateGameSession,
} from "../models/xamz-target-terminate-game-session.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Stream Group Locations
   *
   * @remarks
   * Add locations that can host stream sessions. To add a location, the stream group must be in
   * ACTIVE status. You configure locations and their corresponding capacity for each stream group.
   * Creating a stream group in a location that's nearest to your end users can help minimize
   * latency and improve quality. This operation provisions stream capacity at the specified
   * locations. By default, all locations have 1 or 2 capacity, depending on the stream class
   * option: 2 for 'High' and 1 for 'Ultra' and 'Win2022'. This operation also copies the content
   * files of all associated applications to an internal S3 bucket at each location. This allows
   * Amazon GameLift Streams to host performant stream sessions.
   *
   * @returns Success
   *
   * @throws {@link Operations.AddStreamGroupLocationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addStreamGroupLocations(
    request: Operations.AddStreamGroupLocationsRequest,
    options?: RequestOptions,
  ): ApiPromise<AddStreamGroupLocationsOutput, Operations.AddStreamGroupLocationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}/locations"),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamgroupsLocationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addStreamGroupLocationsOutputSchema },
        errorFactory: Operations.AddStreamGroupLocationsError,
      },
      options,
    );
  }

  /**
   * Associate Applications
   *
   * @remarks
   * When you associate, or link, an application with a stream group, then Amazon GameLift Streams
   * can launch the application using the stream group's allocated compute resources. The stream
   * group must be in ACTIVE status. You can reverse this action by using DisassociateApplications.
   * If a stream group does not already have a linked application, Amazon GameLift Streams will
   * automatically assign the first application provided in ApplicationIdentifiers as the default.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateApplicationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateApplications(
    request: Operations.AssociateApplicationsRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateApplicationsOutput, Operations.AssociateApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}/associations"),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamgroupsAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateApplicationsOutputSchema },
        errorFactory: Operations.AssociateApplicationsError,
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
   * @throws {@link Operations.ClaimGameServer2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  claimGameServer2(
    request: Operations.ClaimGameServer2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ClaimGameServer2Error> {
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
        errorFactory: Operations.ClaimGameServer2Error,
      },
      options,
    );
  }

  /**
   * Create Stream Session Admin Shell
   *
   * @remarks
   * Creates an administrative terminal session with full access to the live runtime environment of
   * the Amazon GameLift Streams stream session. Use the returned credentials (SessionId, StreamUrl
   * and TokenValue) with the Amazon Web Services Systems Manager Session Manager plugin for the CLI
   * to access the terminal session. The stream session must be in one of the following statuses:
   * ACTIVE, CONNECTED, PENDING_CLIENT_RECONNECTION, or RECONNECTING. The StreamUrl is valid for 60
   * seconds. After it expires, call this operation again to get a new URL. The returned credentials
   * grant full access to the live runtime environment of the Amazon GameLift Streams stream
   * session. The operator who connects to the terminal session has the same level of access that
   * your Amazon GameLift Streams applications have, including potentially user input, screen
   * images, and application data files. Grant permissions to call this operation only to trusted
   * IAM identities that require live runtime environment access.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateStreamSessionAdminShellError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createStreamSessionAdminShell(
    request: Operations.CreateStreamSessionAdminShellRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateStreamSessionAdminShellOutput, Operations.CreateStreamSessionAdminShellError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/streamgroups/{Identifier}/streamsessions/{StreamSessionIdentifier}/access",
        ),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [
          { name: "Identifier", value: request.identifier, schema: s.string() },
          { name: "StreamSessionIdentifier", value: request.streamSessionIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: createStreamSessionAdminShellOutputSchema },
        errorFactory: Operations.CreateStreamSessionAdminShellError,
      },
      options,
    );
  }

  /**
   * Create Stream Session Connection
   *
   * @remarks
   * Enables clients to reconnect to a stream session while preserving all session state and data in
   * the disconnected session. This reconnection process can be initiated when a stream session is
   * in either PENDING_CLIENT_RECONNECTION or ACTIVE status. The process works as follows: Initial
   * disconnect: When a client disconnects or loses connection, the stream session transitions from
   * CONNECTED to PENDING_CLIENT_RECONNECTION Reconnection time window: Clients have
   * ConnectionTimeoutSeconds (defined in StartStreamSession) to reconnect before session
   * termination Your backend server must call CreateStreamSessionConnection to initiate
   * reconnection Session transitions to RECONNECTING status Reconnection completion: On successful
   * CreateStreamSessionConnection, session status changes to ACTIVE Provide the new connection
   * information to the requesting client Client must establish connection within
   * ConnectionTimeoutSeconds Session terminates automatically if client fails to connect in time
   * For more information about the stream session lifecycle, see Stream sessions in the Amazon
   * GameLift Streams Developer Guide. To begin re-connecting to an existing stream session, specify
   * the stream group ID and strea
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateStreamSessionConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createStreamSessionConnection(
    request: Operations.CreateStreamSessionConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateStreamSessionConnectionOutput, Operations.CreateStreamSessionConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/streamgroups/{Identifier}/streamsessions/{StreamSessionIdentifier}/connections",
        ),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [
          { name: "Identifier", value: request.identifier, schema: s.string() },
          { name: "StreamSessionIdentifier", value: request.streamSessionIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamgroupsStreamsessionsConnectionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createStreamSessionConnectionOutputSchema },
        errorFactory: Operations.CreateStreamSessionConnectionError,
      },
      options,
    );
  }

  /**
   * Describe Container Group Port Mappings
   *
   * @remarks
   * This API works with the following fleet types: Container Retrieves the port mappings for a
   * container group running on a container fleet. Port mappings show how container ports are mapped
   * to connection ports on the fleet instance. Use this operation to find the connection port for a
   * specific container on a fleet instance. Request options Get port mappings for a game server
   * container group. Provide the fleet ID, set ContainerGroupType to GAME_SERVER, and specify the
   * ComputeName for the game server container group. Get port mappings for a per-instance container
   * group. Provide the fleet ID, set ContainerGroupType to PER_INSTANCE, and specify the InstanceId
   * for the instance. Optionally filter results to a single container by providing a ContainerName.
   * Results This operation returns the fleet ID, fleet ARN, location, container group definition
   * ARN, container group type, compute name (for game server container groups), instance ID, and a
   * list of ContainerGroupPortMapping objects. Each object contains the container name, runtime ID,
   * and a list of port mappings that show how container ports map to connection ports on the
   * instance. Learn more Connect to containers Create a container group de
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeContainerGroupPortMappingsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContainerGroupPortMappings(
    request: Operations.DescribeContainerGroupPortMappingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeContainerGroupPortMappingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeContainerGroupPortMappings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeContainerGroupPortMappingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeContainerGroupPortMappingsError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Deployment
   *
   * @remarks
   * This API works with the following fleet types: Container Retrieves information about a managed
   * container fleet deployment. Request options Get information about the latest deployment for a
   * specific fleet. Provide the fleet ID or ARN. Get information about a specific deployment.
   * Provide the fleet ID or ARN and the deployment ID. Results If successful, a FleetDeployment
   * object is returned.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeFleetDeploymentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetDeployment(
    request: Operations.DescribeFleetDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeFleetDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetDeployment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetDeploymentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeFleetDeploymentError,
      },
      options,
    );
  }

  /**
   * Disassociate Applications
   *
   * @remarks
   * When you disassociate, or unlink, an application from a stream group, you can no longer stream
   * this application by using that stream group's allocated compute resources. Any streams in
   * process will continue until they terminate, which helps avoid interrupting an end-user's
   * stream. Amazon GameLift Streams will not initiate new streams in the stream group using the
   * disassociated application. The disassociate action does not affect the stream capacity of a
   * stream group. To disassociate an application, the stream group must be in ACTIVE status. If you
   * disassociate the default application, Amazon GameLift Streams will automatically choose a new
   * default application from the remaining associated applications. To change which application is
   * the default application, call UpdateStreamGroup and specify a new DefaultApplicationIdentifier.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateApplicationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateApplications(
    request: Operations.DisassociateApplicationsRequest,
    options?: RequestOptions,
  ): ApiPromise<DisassociateApplicationsOutput, Operations.DisassociateApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}/disassociations"),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamgroupsDisassociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disassociateApplicationsOutputSchema },
        errorFactory: Operations.DisassociateApplicationsError,
      },
      options,
    );
  }

  /**
   * Export Stream Session Files
   *
   * @remarks
   * Export the files that your application modifies or generates in a stream session, which can
   * help you debug or verify your application. When your application runs, it generates output
   * files such as logs, diagnostic information, crash dumps, save files, user data, screenshots,
   * and so on. The files can be defined by the engine or frameworks that your application uses, or
   * information that you've programmed your application to output. You can only call this action on
   * a stream session that is in progress, specifically in one of the following statuses ACTIVE,
   * CONNECTED, PENDING_CLIENT_RECONNECTION, and RECONNECTING. You must provide an Amazon Simple
   * Storage Service (Amazon S3) bucket to store the files in. When the session ends, Amazon
   * GameLift Streams produces a compressed folder that contains all of the files and directories
   * that were modified or created by the application during the stream session. AWS uses your
   * security credentials to authenticate and authorize access to your Amazon S3 bucket. Amazon
   * GameLift Streams collects the following generated and modified files. Find them in the
   * corresponding folders in the .zip archive. application/: The folder where your application or
   * game i
   *
   * @returns Success
   *
   * @throws {@link Operations.ExportStreamSessionFilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportStreamSessionFiles(
    request: Operations.ExportStreamSessionFilesRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.ExportStreamSessionFilesError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary(
          "/streamgroups/{Identifier}/streamsessions/{StreamSessionIdentifier}/exportfiles",
        ),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [
          { name: "Identifier", value: request.identifier, schema: s.string() },
          { name: "StreamSessionIdentifier", value: request.streamSessionIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamgroupsStreamsessionsExportfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.ExportStreamSessionFilesError,
      },
      options,
    );
  }

  /**
   * Get Player Connection Details
   *
   * @remarks
   * This API works with the following fleet types: EC2 (server SDK 5.x or later), Container
   * Retrieves connection details for game clients to connect to game sessions. Player gateway
   * benefits: DDoS protection with negligible impact to latency. To enable player gateway on your
   * fleet, set PlayerGatewayMode to ENABLED or REQUIRED when calling CreateFleet or
   * CreateContainerFleet. How to use: After creating a game session and adding players, call this
   * operation with the game session ID and player IDs. When player gateway is enabled, the response
   * includes connection endpoints and player gateway tokens that your game clients can use to
   * connect to the game session through player gateway. To learn more about player gateway
   * integration, see DDoS protection with Amazon GameLift Servers player gateway. When player
   * gateway is disabled or in locations where player gateway is not supported, this operation
   * returns game server connection information without player gateway tokens, so that your game
   * clients directly connect to the game server endpoint.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPlayerConnectionDetailsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPlayerConnectionDetails(
    request: Operations.GetPlayerConnectionDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetPlayerConnectionDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPlayerConnectionDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetPlayerConnectionDetailsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetPlayerConnectionDetailsError,
      },
      options,
    );
  }

  /**
   * List Application Shader Caches
   *
   * @remarks
   * Lists the shader caches associated with an Amazon GameLift Streams application. Each shader
   * cache entry includes its status, associated stream groups, and size in bytes. Returns shader
   * caches associated with the specified Amazon GameLift Streams application in all statuses.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListApplicationShaderCachesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listApplicationShaderCaches(
    request: Operations.ListApplicationShaderCachesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListApplicationShaderCachesOutput, Operations.ListApplicationShaderCachesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/applications/{Identifier}/shadercaches"),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listApplicationShaderCachesOutputSchema },
        errorFactory: Operations.ListApplicationShaderCachesError,
      },
      options,
    );
  }

  /**
   * List Container Group Definition Versions
   *
   * @remarks
   * This API works with the following fleet types: Container Retrieves all versions of a container
   * group definition. Use the pagination parameters to retrieve results in a set of sequential
   * pages. Request options: Get all versions of a specified container group definition. Specify the
   * container group definition name or ARN value. (If the ARN value has a version number, it's
   * ignored.) Results: If successful, this operation returns the complete properties of a set of
   * container group definition versions that match the request. This operation returns the list of
   * container group definitions in descending version order (latest first). Learn more Manage a
   * container group definition
   *
   * @returns Success
   *
   * @throws {@link Operations.ListContainerGroupDefinitionVersionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContainerGroupDefinitionVersions(
    request: Operations.ListContainerGroupDefinitionVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListContainerGroupDefinitionVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListContainerGroupDefinitionVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListContainerGroupDefinitionVersionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListContainerGroupDefinitionVersionsError,
      },
      options,
    );
  }

  /**
   * List Fleet Deployments
   *
   * @remarks
   * This API works with the following fleet types: Container Retrieves a collection of container
   * fleet deployments in an Amazon Web Services Region. Use the pagination parameters to retrieve
   * results as a set of sequential pages. Request options Get a list of all deployments. Call this
   * operation without specifying a fleet ID. Get a list of all deployments for a fleet. Specify the
   * container fleet ID or ARN value. Results If successful, this operation returns a list of
   * deployments that match the request parameters. A NextToken value is also returned if there are
   * more result pages to retrieve. Deployments are returned starting with the latest.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFleetDeploymentsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFleetDeployments(
    request: Operations.ListFleetDeploymentsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListFleetDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFleetDeployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFleetDeploymentsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListFleetDeploymentsError,
      },
      options,
    );
  }

  /**
   * Remove Stream Group Locations
   *
   * @remarks
   * Removes a set of remote locations from this stream group. To remove a location, the stream
   * group must be in ACTIVE status. When you remove a location, Amazon GameLift Streams releases
   * allocated compute resources in that location. Stream sessions can no longer start from removed
   * locations in a stream group. Amazon GameLift Streams also deletes the content files of all
   * associated applications that were in Amazon GameLift Streams's internal Amazon S3 bucket at
   * this location. You cannot remove the Amazon Web Services Region location where you initially
   * created this stream group, known as the primary location. However, you can set the stream
   * capacity to zero to avoid incurring costs for allocated compute resources in that location.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveStreamGroupLocationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeStreamGroupLocations(
    request: Operations.RemoveStreamGroupLocationsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.RemoveStreamGroupLocationsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}/locations"),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [{ name: "locations", value: request.locations, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.RemoveStreamGroupLocationsError,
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
   * @throws {@link Operations.RequestUploadCredentials2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  requestUploadCredentials2(
    request: Operations.RequestUploadCredentials2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RequestUploadCredentials2Error> {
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
        errorFactory: Operations.RequestUploadCredentials2Error,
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
   * @throws {@link Operations.ResolveAlias2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resolveAlias2(
    request: Operations.ResolveAlias2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ResolveAlias2Error> {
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
        errorFactory: Operations.ResolveAlias2Error,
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
   * @throws {@link Operations.ResumeGameServerGroup2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeGameServerGroup2(
    request: Operations.ResumeGameServerGroup2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ResumeGameServerGroup2Error> {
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
        errorFactory: Operations.ResumeGameServerGroup2Error,
      },
      options,
    );
  }

  /**
   * Revoke Stream Url
   *
   * @remarks
   * Revokes a stream URL so that it can no longer start new stream sessions. By default, stream
   * sessions that are already running continue until they end on their own. To also end running
   * sessions, set RevocationMode to REVOKE_AND_TERMINATE_SESSIONS. Revoking a stream URL is
   * permanent. The status of the stream URL changes to REVOKED.
   *
   * @returns Success
   *
   * @throws {@link Operations.RevokeStreamUrlError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeStreamUrl(
    request: Operations.RevokeStreamUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.RevokeStreamUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/streamgroups/{Identifier}/streamurls/{StreamUrlIdentifier}/revoke",
        ),
        auth: this.#auth.sigv4Gameliftstreams,
        pathParams: [
          { name: "Identifier", value: request.identifier, schema: s.string() },
          { name: "StreamUrlIdentifier", value: request.streamUrlIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamgroupsStreamurlsRevokeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.RevokeStreamUrlError,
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
   * @throws {@link Operations.SuspendGameServerGroup2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  suspendGameServerGroup2(
    request: Operations.SuspendGameServerGroup2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SuspendGameServerGroup2Error> {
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
        errorFactory: Operations.SuspendGameServerGroup2Error,
      },
      options,
    );
  }

  /**
   * Terminate Game Session
   *
   * @remarks
   * This API works with the following fleet types: EC2, Anywhere, Container Ends a game session
   * that's currently in progress. Use this action to terminate any game session that isn't in ERROR
   * status. Terminating a game session is the most efficient way to free up a server process when
   * it's hosting a game session that's in a bad state or not ending properly. You can use this
   * action to terminate a game session that's being hosted on any type of Amazon GameLift Servers
   * fleet compute, including computes for managed EC2, managed container, and Anywhere fleets. The
   * game server must be integrated with Amazon GameLift Servers server SDK 5.x or greater. Request
   * options Request termination for a single game session. Provide the game session ID and the
   * termination mode. There are two potential methods for terminating a game session: Initiate a
   * graceful termination using the normal game session shutdown sequence. With this mode, the
   * Amazon GameLift Servers service prompts the server process that's hosting the game session by
   * calling the server SDK callback method OnProcessTerminate(). The callback implementation is
   * part of the custom game server code. It might involve a variety of actions to grace
   *
   * @returns Success
   *
   * @throws {@link Operations.TerminateGameSessionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  terminateGameSession(
    request: Operations.TerminateGameSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TerminateGameSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TerminateGameSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTerminateGameSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TerminateGameSessionError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AddStreamGroupLocationsRequest = {
    /**
     * A stream group to add the specified locations to. This value is an Amazon Resource Name (ARN)
     * or ID that uniquely identifies the stream group resource. Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID:
     * sg-1AB2C3De4.
     */
    identifier: string;
    body?: StreamgroupsLocationsRequest;
  };

  export class AddStreamGroupLocationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddStreamGroupLocationsError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type AssociateApplicationsRequest = {
    /**
     * A stream group to associate to the applications. This value is an Amazon Resource Name (ARN)
     * or ID that uniquely identifies the stream group resource. Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID:
     * sg-1AB2C3De4.
     */
    identifier: string;
    body?: StreamgroupsAssociationsRequest;
  };

  export class AssociateApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateApplicationsError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ClaimGameServer2Request = {
    xAmzTarget: XAmzTargetClaimGameServer;
  };

  export class ClaimGameServer2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ClaimGameServer2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateStreamSessionAdminShellRequest = {
    /**
     * The stream group that runs this stream session. This value is an Amazon Resource Name (ARN)
     * or ID that uniquely identifies the stream group resource. Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID:
     * sg-1AB2C3De4.
     */
    identifier: string;
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the stream session resource.
     * Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamsession/sg-1AB2C3De4/ABC123def4567.
     * Example ID: ABC123def4567.
     */
    streamSessionIdentifier: string;
  };

  export class CreateStreamSessionAdminShellError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"streamSessionAccessNotReadyException", StreamSessionAccessNotReadyException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStreamSessionAdminShellError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 409,
        kind: "streamSessionAccessNotReadyException",
        decode: { kind: "json", schema: streamSessionAccessNotReadyExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateStreamSessionConnectionRequest = {
    /**
     * Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example
     * ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID:
     * sg-1AB2C3De4. The stream group that you want to run this stream session with. The stream
     * group must be in ACTIVE status.
     */
    identifier: string;
    /**
     * Amazon Resource Name (ARN) or ID that uniquely identifies the stream session resource.
     * Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamsession/sg-1AB2C3De4/ABC123def4567.
     * Example ID: ABC123def4567. The stream session must be in PENDING_CLIENT_RECONNECTION or
     * ACTIVE status.
     */
    streamSessionIdentifier: string;
    body?: StreamgroupsStreamsessionsConnectionsRequest;
  };

  export class CreateStreamSessionConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"gameliftstreamsConflictException", GameliftstreamsConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStreamSessionConnectionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "gameliftstreamsConflictException",
        decode: { kind: "json", schema: gameliftstreamsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeContainerGroupPortMappingsRequest = {
    xAmzTarget: XAmzTargetDescribeContainerGroupPortMappings;
  };

  export class DescribeContainerGroupPortMappingsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContainerGroupPortMappingsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetDeploymentRequest = {
    xAmzTarget: XAmzTargetDescribeFleetDeployment;
  };

  export class DescribeFleetDeploymentError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetDeploymentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateApplicationsRequest = {
    /**
     * A stream group to disassociate these applications from. This value is an Amazon Resource Name
     * (ARN) or ID that uniquely identifies the stream group resource. Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID:
     * sg-1AB2C3De4.
     */
    identifier: string;
    body?: StreamgroupsDisassociationsRequest;
  };

  export class DisassociateApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateApplicationsError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ExportStreamSessionFilesRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example
     * ID: sg-1AB2C3De4.
     */
    identifier: string;
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the stream session resource.
     * Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamsession/sg-1AB2C3De4/ABC123def4567.
     * Example ID: ABC123def4567.
     */
    streamSessionIdentifier: string;
    body?: StreamgroupsStreamsessionsExportfilesRequest;
  };

  export class ExportStreamSessionFilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportStreamSessionFilesError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetPlayerConnectionDetailsRequest = {
    xAmzTarget: XAmzTargetGetPlayerConnectionDetails;
  };

  export class GetPlayerConnectionDetailsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPlayerConnectionDetailsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApplicationShaderCachesRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the application resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example
     * ID: a-9ZY8X7Wv6.
     */
    identifier: string;
  };

  export class ListApplicationShaderCachesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationShaderCachesError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListContainerGroupDefinitionVersionsRequest = {
    xAmzTarget: XAmzTargetListContainerGroupDefinitionVersions;
  };

  export class ListContainerGroupDefinitionVersionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListContainerGroupDefinitionVersionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFleetDeploymentsRequest = {
    xAmzTarget: XAmzTargetListFleetDeployments;
  };

  export class ListFleetDeploymentsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListFleetDeploymentsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveStreamGroupLocationsRequest = {
    /**
     * A stream group to remove the specified locations from. This value is an Amazon Resource Name
     * (ARN) or ID that uniquely identifies the stream group resource. Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID:
     * sg-1AB2C3De4.
     */
    identifier: string;
    /**
     * A set of locations to remove this stream group. For example, us-east-1. For a complete list
     * of locations that Amazon GameLift Streams supports, refer to Regions, quotas, and limitations
     * in the Amazon GameLift Streams Developer Guide.
     */
    locations: string[];
  };

  export class RemoveStreamGroupLocationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveStreamGroupLocationsError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RequestUploadCredentials2Request = {
    xAmzTarget: XAmzTargetRequestUploadCredentials;
  };

  export class RequestUploadCredentials2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RequestUploadCredentials2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ResolveAlias2Request = {
    xAmzTarget: XAmzTargetResolveAlias;
  };

  export class ResolveAlias2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ResolveAlias2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ResumeGameServerGroup2Request = {
    xAmzTarget: XAmzTargetResumeGameServerGroup;
  };

  export class ResumeGameServerGroup2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ResumeGameServerGroup2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RevokeStreamUrlRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example
     * ID: sg-1AB2C3De4. This is the stream group that owns the stream URL.
     */
    identifier: string;
    /**
     * The unique identifier of the stream URL to revoke. Specify a stream URL ID or Amazon Resource
     * Name (ARN). Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamurl/sg-1AB2C3De4/su-1AB2C3De4. Example
     * ID: su-1AB2C3De4.
     */
    streamUrlIdentifier: string;
    body?: StreamgroupsStreamurlsRevokeRequest;
  };

  export class RevokeStreamUrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeStreamUrlError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type SuspendGameServerGroup2Request = {
    xAmzTarget: XAmzTargetSuspendGameServerGroup;
  };

  export class SuspendGameServerGroup2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SuspendGameServerGroup2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TerminateGameSessionRequest = {
    xAmzTarget: XAmzTargetTerminateGameSession;
  };

  export class TerminateGameSessionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TerminateGameSessionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
