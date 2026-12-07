<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 20 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-gamelift`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addStreamGroupLocations

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addStreamGroupLocations(request: Operations.AddStreamGroupLocationsRequest, options?: RequestOptions): ApiPromise<AddStreamGroupLocationsOutput, Operations.AddStreamGroupLocationsError>`
- **Wire**: `POST /streamgroups/{Identifier}/locations`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddStreamGroupLocationsOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.AddStreamGroupLocationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AddStreamGroupLocationsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `StreamgroupsLocationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamgroupsLocationsRequest` | `streamgroupsLocationsRequestSchema` | `src/models/streamgroups-locations-request.ts` |
| `AddStreamGroupLocationsOutput` | `addStreamGroupLocationsOutputSchema` | `src/models/add-stream-group-locations-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### associateApplications

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateApplications(request: Operations.AssociateApplicationsRequest, options?: RequestOptions): ApiPromise<AssociateApplicationsOutput, Operations.AssociateApplicationsError>`
- **Wire**: `POST /streamgroups/{Identifier}/associations`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateApplicationsOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.AssociateApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateApplicationsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `StreamgroupsAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamgroupsAssociationsRequest` | `streamgroupsAssociationsRequestSchema` | `src/models/streamgroups-associations-request.ts` |
| `AssociateApplicationsOutput` | `associateApplicationsOutputSchema` | `src/models/associate-applications-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### claimGameServer2

- **Signature**: `claimGameServer2(request: Operations.ClaimGameServer2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ClaimGameServer2Error>`
- **Wire**: `POST /#ClaimGameServer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.ClaimGameServer2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ClaimGameServer2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetClaimGameServer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetClaimGameServer` | `xAmzTargetClaimGameServerSchema` | `src/models/xamz-target-claim-game-server.ts` |

### createStreamSessionAdminShell

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createStreamSessionAdminShell(request: Operations.CreateStreamSessionAdminShellRequest, options?: RequestOptions): ApiPromise<CreateStreamSessionAdminShellOutput, Operations.CreateStreamSessionAdminShellError>`
- **Wire**: `POST /streamgroups/{Identifier}/streamsessions/{StreamSessionIdentifier}/access`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateStreamSessionAdminShellOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.CreateStreamSessionAdminShellError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"streamSessionAccessNotReadyException"` [409] `StreamSessionAccessNotReadyException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateStreamSessionAdminShellRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `streamSessionIdentifier` | `path` | `StreamSessionIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateStreamSessionAdminShellOutput` | `createStreamSessionAdminShellOutputSchema` | `src/models/create-stream-session-admin-shell-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `StreamSessionAccessNotReadyException` | `streamSessionAccessNotReadyExceptionSchema` | `src/models/stream-session-access-not-ready-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createStreamSessionConnection

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createStreamSessionConnection(request: Operations.CreateStreamSessionConnectionRequest, options?: RequestOptions): ApiPromise<CreateStreamSessionConnectionOutput, Operations.CreateStreamSessionConnectionError>`
- **Wire**: `POST /streamgroups/{Identifier}/streamsessions/{StreamSessionIdentifier}/connections`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateStreamSessionConnectionOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.CreateStreamSessionConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"gameliftstreamsConflictException"` [409] `GameliftstreamsConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateStreamSessionConnectionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `streamSessionIdentifier` | `path` | `StreamSessionIdentifier` | `string` | yes |
| `body` | `body` | — | `StreamgroupsStreamsessionsConnectionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamgroupsStreamsessionsConnectionsRequest` | `streamgroupsStreamsessionsConnectionsRequestSchema` | `src/models/streamgroups-streamsessions-connections-request.ts` |
| `CreateStreamSessionConnectionOutput` | `createStreamSessionConnectionOutputSchema` | `src/models/create-stream-session-connection-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `GameliftstreamsConflictException` | `gameliftstreamsConflictExceptionSchema` | `src/models/gameliftstreams-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeContainerGroupPortMappings

- **Signature**: `describeContainerGroupPortMappings(request: Operations.DescribeContainerGroupPortMappingsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeContainerGroupPortMappingsError>`
- **Wire**: `POST /#DescribeContainerGroupPortMappings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.DescribeContainerGroupPortMappingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeContainerGroupPortMappingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeContainerGroupPortMappings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeContainerGroupPortMappings` | `xAmzTargetDescribeContainerGroupPortMappingsSchema` | `src/models/xamz-target-describe-container-group-port-mappings.ts` |

### describeFleetDeployment

- **Signature**: `describeFleetDeployment(request: Operations.DescribeFleetDeploymentRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeFleetDeploymentError>`
- **Wire**: `POST /#DescribeFleetDeployment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.DescribeFleetDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeFleetDeploymentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetDeployment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetDeployment` | `xAmzTargetDescribeFleetDeploymentSchema` | `src/models/xamz-target-describe-fleet-deployment.ts` |

### disassociateApplications

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateApplications(request: Operations.DisassociateApplicationsRequest, options?: RequestOptions): ApiPromise<DisassociateApplicationsOutput, Operations.DisassociateApplicationsError>`
- **Wire**: `POST /streamgroups/{Identifier}/disassociations`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateApplicationsOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.DisassociateApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateApplicationsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `StreamgroupsDisassociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamgroupsDisassociationsRequest` | `streamgroupsDisassociationsRequestSchema` | `src/models/streamgroups-disassociations-request.ts` |
| `DisassociateApplicationsOutput` | `disassociateApplicationsOutputSchema` | `src/models/disassociate-applications-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### exportStreamSessionFiles

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `exportStreamSessionFiles(request: Operations.ExportStreamSessionFilesRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.ExportStreamSessionFilesError>`
- **Wire**: `PUT /streamgroups/{Identifier}/streamsessions/{StreamSessionIdentifier}/exportfiles`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.ExportStreamSessionFilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExportStreamSessionFilesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `streamSessionIdentifier` | `path` | `StreamSessionIdentifier` | `string` | yes |
| `body` | `body` | — | `StreamgroupsStreamsessionsExportfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamgroupsStreamsessionsExportfilesRequest` | `streamgroupsStreamsessionsExportfilesRequestSchema` | `src/models/streamgroups-streamsessions-exportfiles-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getPlayerConnectionDetails

- **Signature**: `getPlayerConnectionDetails(request: Operations.GetPlayerConnectionDetailsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetPlayerConnectionDetailsError>`
- **Wire**: `POST /#GetPlayerConnectionDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.GetPlayerConnectionDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPlayerConnectionDetailsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPlayerConnectionDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPlayerConnectionDetails` | `xAmzTargetGetPlayerConnectionDetailsSchema` | `src/models/xamz-target-get-player-connection-details.ts` |

### listApplicationShaderCaches

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listApplicationShaderCaches(request: Operations.ListApplicationShaderCachesRequest, options?: RequestOptions): ApiPromise<ListApplicationShaderCachesOutput, Operations.ListApplicationShaderCachesError>`
- **Wire**: `GET /applications/{Identifier}/shadercaches`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListApplicationShaderCachesOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.ListApplicationShaderCachesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListApplicationShaderCachesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListApplicationShaderCachesOutput` | `listApplicationShaderCachesOutputSchema` | `src/models/list-application-shader-caches-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listContainerGroupDefinitionVersions

- **Signature**: `listContainerGroupDefinitionVersions(request: Operations.ListContainerGroupDefinitionVersionsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListContainerGroupDefinitionVersionsError>`
- **Wire**: `POST /#ListContainerGroupDefinitionVersions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.ListContainerGroupDefinitionVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListContainerGroupDefinitionVersionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContainerGroupDefinitionVersions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContainerGroupDefinitionVersions` | `xAmzTargetListContainerGroupDefinitionVersionsSchema` | `src/models/xamz-target-list-container-group-definition-versions.ts` |

### listFleetDeployments

- **Signature**: `listFleetDeployments(request: Operations.ListFleetDeploymentsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListFleetDeploymentsError>`
- **Wire**: `POST /#ListFleetDeployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.ListFleetDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFleetDeploymentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFleetDeployments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFleetDeployments` | `xAmzTargetListFleetDeploymentsSchema` | `src/models/xamz-target-list-fleet-deployments.ts` |

### removeStreamGroupLocations

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeStreamGroupLocations(request: Operations.RemoveStreamGroupLocationsRequest, options?: RequestOptions): ApiPromise<string, Operations.RemoveStreamGroupLocationsError>`
- **Wire**: `DELETE /streamgroups/{Identifier}/locations`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.RemoveStreamGroupLocationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveStreamGroupLocationsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `locations` | `query` | — | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### requestUploadCredentials2

- **Signature**: `requestUploadCredentials2(request: Operations.RequestUploadCredentials2Request, options?: RequestOptions): ApiPromise<undefined, Operations.RequestUploadCredentials2Error>`
- **Wire**: `POST /#RequestUploadCredentials`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.RequestUploadCredentials2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RequestUploadCredentials2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRequestUploadCredentials` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRequestUploadCredentials` | `xAmzTargetRequestUploadCredentialsSchema` | `src/models/xamz-target-request-upload-credentials.ts` |

### resolveAlias2

- **Signature**: `resolveAlias2(request: Operations.ResolveAlias2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ResolveAlias2Error>`
- **Wire**: `POST /#ResolveAlias`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.ResolveAlias2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResolveAlias2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetResolveAlias` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetResolveAlias` | `xAmzTargetResolveAliasSchema` | `src/models/xamz-target-resolve-alias.ts` |

### resumeGameServerGroup2

- **Signature**: `resumeGameServerGroup2(request: Operations.ResumeGameServerGroup2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ResumeGameServerGroup2Error>`
- **Wire**: `POST /#ResumeGameServerGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.ResumeGameServerGroup2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResumeGameServerGroup2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetResumeGameServerGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetResumeGameServerGroup` | `xAmzTargetResumeGameServerGroupSchema` | `src/models/xamz-target-resume-game-server-group.ts` |

### revokeStreamUrl

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `revokeStreamUrl(request: Operations.RevokeStreamUrlRequest, options?: RequestOptions): ApiPromise<string, Operations.RevokeStreamUrlError>`
- **Wire**: `POST /streamgroups/{Identifier}/streamurls/{StreamUrlIdentifier}/revoke`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.RevokeStreamUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RevokeStreamUrlRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `streamUrlIdentifier` | `path` | `StreamUrlIdentifier` | `string` | yes |
| `body` | `body` | — | `StreamgroupsStreamurlsRevokeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamgroupsStreamurlsRevokeRequest` | `streamgroupsStreamurlsRevokeRequestSchema` | `src/models/streamgroups-streamurls-revoke-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### suspendGameServerGroup2

- **Signature**: `suspendGameServerGroup2(request: Operations.SuspendGameServerGroup2Request, options?: RequestOptions): ApiPromise<undefined, Operations.SuspendGameServerGroup2Error>`
- **Wire**: `POST /#SuspendGameServerGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.SuspendGameServerGroup2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SuspendGameServerGroup2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSuspendGameServerGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSuspendGameServerGroup` | `xAmzTargetSuspendGameServerGroupSchema` | `src/models/xamz-target-suspend-game-server-group.ts` |

### terminateGameSession

- **Signature**: `terminateGameSession(request: Operations.TerminateGameSessionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.TerminateGameSessionError>`
- **Wire**: `POST /#TerminateGameSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Operations.TerminateGameSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TerminateGameSessionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTerminateGameSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTerminateGameSession` | `xAmzTargetTerminateGameSessionSchema` | `src/models/xamz-target-terminate-game-session.ts` |

