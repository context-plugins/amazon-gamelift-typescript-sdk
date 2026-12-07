<!-- Generated file — do not edit; regenerated with the SDK. -->

# AmazonGamelift — operations

Accessor: `client.amazonGamelift` · Source: `src/resources/amazon-gamelift.ts` · 107 operations · Request and error types: namespace `AmazonGamelift`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-gamelift`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptMatch

- **Signature**: `acceptMatch(request: AmazonGamelift.AcceptMatchRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.AcceptMatchError>`
- **Wire**: `POST /#AcceptMatch`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.AcceptMatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.AcceptMatchRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### claimGameServer

- **Signature**: `claimGameServer(request: AmazonGamelift.ClaimGameServerRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ClaimGameServerError>`
- **Wire**: `POST /#ClaimGameServer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ClaimGameServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ClaimGameServerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetClaimGameServer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetClaimGameServer` | `xAmzTargetClaimGameServerSchema` | `src/models/xamz-target-claim-game-server.ts` |

### createAlias

- **Signature**: `createAlias(request: AmazonGamelift.CreateAliasRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateAliasError>`
- **Wire**: `POST /#CreateAlias`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateAliasRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateAlias` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateAlias` | `xAmzTargetCreateAliasSchema` | `src/models/xamz-target-create-alias.ts` |

### createBuild

- **Signature**: `createBuild(request: AmazonGamelift.CreateBuildRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateBuildError>`
- **Wire**: `POST /#CreateBuild`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateBuildError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateBuildRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateBuild` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateBuild` | `xAmzTargetCreateBuildSchema` | `src/models/xamz-target-create-build.ts` |

### createFleet

- **Signature**: `createFleet(request: AmazonGamelift.CreateFleetRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateFleetError>`
- **Wire**: `POST /#CreateFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateFleetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateFleet` | `xAmzTargetCreateFleetSchema` | `src/models/xamz-target-create-fleet.ts` |

### createFleetLocations

- **Signature**: `createFleetLocations(request: AmazonGamelift.CreateFleetLocationsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateFleetLocationsError>`
- **Wire**: `POST /#CreateFleetLocations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateFleetLocationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateFleetLocationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateFleetLocations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateFleetLocations` | `xAmzTargetCreateFleetLocationsSchema` | `src/models/xamz-target-create-fleet-locations.ts` |

### createGameServerGroup

- **Signature**: `createGameServerGroup(request: AmazonGamelift.CreateGameServerGroupRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateGameServerGroupError>`
- **Wire**: `POST /#CreateGameServerGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateGameServerGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateGameServerGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateGameServerGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateGameServerGroup` | `xAmzTargetCreateGameServerGroupSchema` | `src/models/xamz-target-create-game-server-group.ts` |

### createGameSession

- **Signature**: `createGameSession(request: AmazonGamelift.CreateGameSessionRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateGameSessionError>`
- **Wire**: `POST /#CreateGameSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateGameSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateGameSessionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateGameSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateGameSession` | `xAmzTargetCreateGameSessionSchema` | `src/models/xamz-target-create-game-session.ts` |

### createGameSessionQueue

- **Signature**: `createGameSessionQueue(request: AmazonGamelift.CreateGameSessionQueueRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateGameSessionQueueError>`
- **Wire**: `POST /#CreateGameSessionQueue`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateGameSessionQueueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateGameSessionQueueRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateGameSessionQueue` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateGameSessionQueue` | `xAmzTargetCreateGameSessionQueueSchema` | `src/models/xamz-target-create-game-session-queue.ts` |

### createLocation

- **Signature**: `createLocation(request: AmazonGamelift.CreateLocationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateLocationError>`
- **Wire**: `POST /#CreateLocation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateLocationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateLocationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateLocation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateLocation` | `xAmzTargetCreateLocationSchema` | `src/models/xamz-target-create-location.ts` |

### createMatchmakingConfiguration

- **Signature**: `createMatchmakingConfiguration(request: AmazonGamelift.CreateMatchmakingConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateMatchmakingConfigurationError>`
- **Wire**: `POST /#CreateMatchmakingConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateMatchmakingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateMatchmakingConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateMatchmakingConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateMatchmakingConfiguration` | `xAmzTargetCreateMatchmakingConfigurationSchema` | `src/models/xamz-target-create-matchmaking-configuration.ts` |

### createMatchmakingRuleSet

- **Signature**: `createMatchmakingRuleSet(request: AmazonGamelift.CreateMatchmakingRuleSetRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateMatchmakingRuleSetError>`
- **Wire**: `POST /#CreateMatchmakingRuleSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateMatchmakingRuleSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateMatchmakingRuleSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateMatchmakingRuleSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateMatchmakingRuleSet` | `xAmzTargetCreateMatchmakingRuleSetSchema` | `src/models/xamz-target-create-matchmaking-rule-set.ts` |

### createPlayerSession

- **Signature**: `createPlayerSession(request: AmazonGamelift.CreatePlayerSessionRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreatePlayerSessionError>`
- **Wire**: `POST /#CreatePlayerSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreatePlayerSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreatePlayerSessionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePlayerSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePlayerSession` | `xAmzTargetCreatePlayerSessionSchema` | `src/models/xamz-target-create-player-session.ts` |

### createPlayerSessions

- **Signature**: `createPlayerSessions(request: AmazonGamelift.CreatePlayerSessionsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreatePlayerSessionsError>`
- **Wire**: `POST /#CreatePlayerSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreatePlayerSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreatePlayerSessionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePlayerSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePlayerSessions` | `xAmzTargetCreatePlayerSessionsSchema` | `src/models/xamz-target-create-player-sessions.ts` |

### createScript

- **Signature**: `createScript(request: AmazonGamelift.CreateScriptRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateScriptError>`
- **Wire**: `POST /#CreateScript`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateScriptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateScriptRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateScript` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateScript` | `xAmzTargetCreateScriptSchema` | `src/models/xamz-target-create-script.ts` |

### createVpcPeeringAuthorization

- **Signature**: `createVpcPeeringAuthorization(request: AmazonGamelift.CreateVpcPeeringAuthorizationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateVpcPeeringAuthorizationError>`
- **Wire**: `POST /#CreateVpcPeeringAuthorization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateVpcPeeringAuthorizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateVpcPeeringAuthorizationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateVpcPeeringAuthorization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateVpcPeeringAuthorization` | `xAmzTargetCreateVpcPeeringAuthorizationSchema` | `src/models/xamz-target-create-vpc-peering-authorization.ts` |

### createVpcPeeringConnection

- **Signature**: `createVpcPeeringConnection(request: AmazonGamelift.CreateVpcPeeringConnectionRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.CreateVpcPeeringConnectionError>`
- **Wire**: `POST /#CreateVpcPeeringConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.CreateVpcPeeringConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.CreateVpcPeeringConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateVpcPeeringConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateVpcPeeringConnection` | `xAmzTargetCreateVpcPeeringConnectionSchema` | `src/models/xamz-target-create-vpc-peering-connection.ts` |

### deleteAlias

- **Signature**: `deleteAlias(request: AmazonGamelift.DeleteAliasRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteAliasError>`
- **Wire**: `POST /#DeleteAlias`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteAliasRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAlias` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAlias` | `xAmzTargetDeleteAliasSchema` | `src/models/xamz-target-delete-alias.ts` |

### deleteBuild

- **Signature**: `deleteBuild(request: AmazonGamelift.DeleteBuildRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteBuildError>`
- **Wire**: `POST /#DeleteBuild`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteBuildError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteBuildRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBuild` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBuild` | `xAmzTargetDeleteBuildSchema` | `src/models/xamz-target-delete-build.ts` |

### deleteFleet

- **Signature**: `deleteFleet(request: AmazonGamelift.DeleteFleetRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteFleetError>`
- **Wire**: `POST /#DeleteFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteFleetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFleet` | `xAmzTargetDeleteFleetSchema` | `src/models/xamz-target-delete-fleet.ts` |

### deleteFleetLocations

- **Signature**: `deleteFleetLocations(request: AmazonGamelift.DeleteFleetLocationsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteFleetLocationsError>`
- **Wire**: `POST /#DeleteFleetLocations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteFleetLocationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteFleetLocationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFleetLocations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFleetLocations` | `xAmzTargetDeleteFleetLocationsSchema` | `src/models/xamz-target-delete-fleet-locations.ts` |

### deleteGameServerGroup

- **Signature**: `deleteGameServerGroup(request: AmazonGamelift.DeleteGameServerGroupRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteGameServerGroupError>`
- **Wire**: `POST /#DeleteGameServerGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteGameServerGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteGameServerGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteGameServerGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteGameServerGroup` | `xAmzTargetDeleteGameServerGroupSchema` | `src/models/xamz-target-delete-game-server-group.ts` |

### deleteGameSessionQueue

- **Signature**: `deleteGameSessionQueue(request: AmazonGamelift.DeleteGameSessionQueueRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteGameSessionQueueError>`
- **Wire**: `POST /#DeleteGameSessionQueue`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteGameSessionQueueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteGameSessionQueueRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteGameSessionQueue` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteGameSessionQueue` | `xAmzTargetDeleteGameSessionQueueSchema` | `src/models/xamz-target-delete-game-session-queue.ts` |

### deleteLocation

- **Signature**: `deleteLocation(request: AmazonGamelift.DeleteLocationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteLocationError>`
- **Wire**: `POST /#DeleteLocation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteLocationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteLocationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLocation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLocation` | `xAmzTargetDeleteLocationSchema` | `src/models/xamz-target-delete-location.ts` |

### deleteMatchmakingConfiguration

- **Signature**: `deleteMatchmakingConfiguration(request: AmazonGamelift.DeleteMatchmakingConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteMatchmakingConfigurationError>`
- **Wire**: `POST /#DeleteMatchmakingConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteMatchmakingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteMatchmakingConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteMatchmakingConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteMatchmakingConfiguration` | `xAmzTargetDeleteMatchmakingConfigurationSchema` | `src/models/xamz-target-delete-matchmaking-configuration.ts` |

### deleteMatchmakingRuleSet

- **Signature**: `deleteMatchmakingRuleSet(request: AmazonGamelift.DeleteMatchmakingRuleSetRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteMatchmakingRuleSetError>`
- **Wire**: `POST /#DeleteMatchmakingRuleSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteMatchmakingRuleSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteMatchmakingRuleSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteMatchmakingRuleSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteMatchmakingRuleSet` | `xAmzTargetDeleteMatchmakingRuleSetSchema` | `src/models/xamz-target-delete-matchmaking-rule-set.ts` |

### deleteScalingPolicy

- **Signature**: `deleteScalingPolicy(request: AmazonGamelift.DeleteScalingPolicyRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteScalingPolicyError>`
- **Wire**: `POST /#DeleteScalingPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteScalingPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteScalingPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteScalingPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteScalingPolicy` | `xAmzTargetDeleteScalingPolicySchema` | `src/models/xamz-target-delete-scaling-policy.ts` |

### deleteScript

- **Signature**: `deleteScript(request: AmazonGamelift.DeleteScriptRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteScriptError>`
- **Wire**: `POST /#DeleteScript`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteScriptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteScriptRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteScript` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteScript` | `xAmzTargetDeleteScriptSchema` | `src/models/xamz-target-delete-script.ts` |

### deleteVpcPeeringAuthorization

- **Signature**: `deleteVpcPeeringAuthorization(request: AmazonGamelift.DeleteVpcPeeringAuthorizationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteVpcPeeringAuthorizationError>`
- **Wire**: `POST /#DeleteVpcPeeringAuthorization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteVpcPeeringAuthorizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteVpcPeeringAuthorizationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteVpcPeeringAuthorization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteVpcPeeringAuthorization` | `xAmzTargetDeleteVpcPeeringAuthorizationSchema` | `src/models/xamz-target-delete-vpc-peering-authorization.ts` |

### deleteVpcPeeringConnection

- **Signature**: `deleteVpcPeeringConnection(request: AmazonGamelift.DeleteVpcPeeringConnectionRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeleteVpcPeeringConnectionError>`
- **Wire**: `POST /#DeleteVpcPeeringConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeleteVpcPeeringConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeleteVpcPeeringConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteVpcPeeringConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteVpcPeeringConnection` | `xAmzTargetDeleteVpcPeeringConnectionSchema` | `src/models/xamz-target-delete-vpc-peering-connection.ts` |

### deregisterCompute

- **Signature**: `deregisterCompute(request: AmazonGamelift.DeregisterComputeRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeregisterComputeError>`
- **Wire**: `POST /#DeregisterCompute`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeregisterComputeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeregisterComputeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeregisterCompute` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeregisterCompute` | `xAmzTargetDeregisterComputeSchema` | `src/models/xamz-target-deregister-compute.ts` |

### deregisterGameServer

- **Signature**: `deregisterGameServer(request: AmazonGamelift.DeregisterGameServerRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DeregisterGameServerError>`
- **Wire**: `POST /#DeregisterGameServer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DeregisterGameServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DeregisterGameServerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeregisterGameServer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeregisterGameServer` | `xAmzTargetDeregisterGameServerSchema` | `src/models/xamz-target-deregister-game-server.ts` |

### describeAlias

- **Signature**: `describeAlias(request: AmazonGamelift.DescribeAliasRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeAliasError>`
- **Wire**: `POST /#DescribeAlias`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeAliasRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAlias` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAlias` | `xAmzTargetDescribeAliasSchema` | `src/models/xamz-target-describe-alias.ts` |

### describeBuild

- **Signature**: `describeBuild(request: AmazonGamelift.DescribeBuildRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeBuildError>`
- **Wire**: `POST /#DescribeBuild`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeBuildError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeBuildRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBuild` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBuild` | `xAmzTargetDescribeBuildSchema` | `src/models/xamz-target-describe-build.ts` |

### describeCompute

- **Signature**: `describeCompute(request: AmazonGamelift.DescribeComputeRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeComputeError>`
- **Wire**: `POST /#DescribeCompute`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeComputeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeComputeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeCompute` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeCompute` | `xAmzTargetDescribeComputeSchema` | `src/models/xamz-target-describe-compute.ts` |

### describeEc2InstanceLimits

- **Signature**: `describeEc2InstanceLimits(request: AmazonGamelift.DescribeEc2InstanceLimitsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeEc2InstanceLimitsError>`
- **Wire**: `POST /#DescribeEC2InstanceLimits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeEc2InstanceLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeEc2InstanceLimitsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEc2InstanceLimits` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEc2InstanceLimits` | `xAmzTargetDescribeEc2InstanceLimitsSchema` | `src/models/xamz-target-describe-ec2-instance-limits.ts` |

### describeFleetAttributes

- **Signature**: `describeFleetAttributes(request: AmazonGamelift.DescribeFleetAttributesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeFleetAttributesError>`
- **Wire**: `POST /#DescribeFleetAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeFleetAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeFleetAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetAttributes` | `xAmzTargetDescribeFleetAttributesSchema` | `src/models/xamz-target-describe-fleet-attributes.ts` |

### describeFleetCapacity

- **Signature**: `describeFleetCapacity(request: AmazonGamelift.DescribeFleetCapacityRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeFleetCapacityError>`
- **Wire**: `POST /#DescribeFleetCapacity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeFleetCapacityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeFleetCapacityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetCapacity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetCapacity` | `xAmzTargetDescribeFleetCapacitySchema` | `src/models/xamz-target-describe-fleet-capacity.ts` |

### describeFleetEvents

- **Signature**: `describeFleetEvents(request: AmazonGamelift.DescribeFleetEventsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeFleetEventsError>`
- **Wire**: `POST /#DescribeFleetEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeFleetEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeFleetEventsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetEvents` | `xAmzTargetDescribeFleetEventsSchema` | `src/models/xamz-target-describe-fleet-events.ts` |

### describeFleetLocationAttributes

- **Signature**: `describeFleetLocationAttributes(request: AmazonGamelift.DescribeFleetLocationAttributesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeFleetLocationAttributesError>`
- **Wire**: `POST /#DescribeFleetLocationAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeFleetLocationAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeFleetLocationAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetLocationAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetLocationAttributes` | `xAmzTargetDescribeFleetLocationAttributesSchema` | `src/models/xamz-target-describe-fleet-location-attributes.ts` |

### describeFleetLocationCapacity

- **Signature**: `describeFleetLocationCapacity(request: AmazonGamelift.DescribeFleetLocationCapacityRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeFleetLocationCapacityError>`
- **Wire**: `POST /#DescribeFleetLocationCapacity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeFleetLocationCapacityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeFleetLocationCapacityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetLocationCapacity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetLocationCapacity` | `xAmzTargetDescribeFleetLocationCapacitySchema` | `src/models/xamz-target-describe-fleet-location-capacity.ts` |

### describeFleetLocationUtilization

- **Signature**: `describeFleetLocationUtilization(request: AmazonGamelift.DescribeFleetLocationUtilizationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeFleetLocationUtilizationError>`
- **Wire**: `POST /#DescribeFleetLocationUtilization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeFleetLocationUtilizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeFleetLocationUtilizationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetLocationUtilization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetLocationUtilization` | `xAmzTargetDescribeFleetLocationUtilizationSchema` | `src/models/xamz-target-describe-fleet-location-utilization.ts` |

### describeFleetPortSettings

- **Signature**: `describeFleetPortSettings(request: AmazonGamelift.DescribeFleetPortSettingsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeFleetPortSettingsError>`
- **Wire**: `POST /#DescribeFleetPortSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeFleetPortSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeFleetPortSettingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetPortSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetPortSettings` | `xAmzTargetDescribeFleetPortSettingsSchema` | `src/models/xamz-target-describe-fleet-port-settings.ts` |

### describeFleetUtilization

- **Signature**: `describeFleetUtilization(request: AmazonGamelift.DescribeFleetUtilizationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeFleetUtilizationError>`
- **Wire**: `POST /#DescribeFleetUtilization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeFleetUtilizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeFleetUtilizationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetUtilization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetUtilization` | `xAmzTargetDescribeFleetUtilizationSchema` | `src/models/xamz-target-describe-fleet-utilization.ts` |

### describeGameServer

- **Signature**: `describeGameServer(request: AmazonGamelift.DescribeGameServerRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeGameServerError>`
- **Wire**: `POST /#DescribeGameServer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeGameServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeGameServerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGameServer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGameServer` | `xAmzTargetDescribeGameServerSchema` | `src/models/xamz-target-describe-game-server.ts` |

### describeGameServerGroup

- **Signature**: `describeGameServerGroup(request: AmazonGamelift.DescribeGameServerGroupRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeGameServerGroupError>`
- **Wire**: `POST /#DescribeGameServerGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeGameServerGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeGameServerGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGameServerGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGameServerGroup` | `xAmzTargetDescribeGameServerGroupSchema` | `src/models/xamz-target-describe-game-server-group.ts` |

### describeGameServerInstances

- **Signature**: `describeGameServerInstances(request: AmazonGamelift.DescribeGameServerInstancesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeGameServerInstancesError>`
- **Wire**: `POST /#DescribeGameServerInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeGameServerInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeGameServerInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGameServerInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGameServerInstances` | `xAmzTargetDescribeGameServerInstancesSchema` | `src/models/xamz-target-describe-game-server-instances.ts` |

### describeGameSessionDetails

- **Signature**: `describeGameSessionDetails(request: AmazonGamelift.DescribeGameSessionDetailsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeGameSessionDetailsError>`
- **Wire**: `POST /#DescribeGameSessionDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeGameSessionDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeGameSessionDetailsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGameSessionDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGameSessionDetails` | `xAmzTargetDescribeGameSessionDetailsSchema` | `src/models/xamz-target-describe-game-session-details.ts` |

### describeGameSessionPlacement

- **Signature**: `describeGameSessionPlacement(request: AmazonGamelift.DescribeGameSessionPlacementRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeGameSessionPlacementError>`
- **Wire**: `POST /#DescribeGameSessionPlacement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeGameSessionPlacementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeGameSessionPlacementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGameSessionPlacement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGameSessionPlacement` | `xAmzTargetDescribeGameSessionPlacementSchema` | `src/models/xamz-target-describe-game-session-placement.ts` |

### describeGameSessionQueues

- **Signature**: `describeGameSessionQueues(request: AmazonGamelift.DescribeGameSessionQueuesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeGameSessionQueuesError>`
- **Wire**: `POST /#DescribeGameSessionQueues`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeGameSessionQueuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeGameSessionQueuesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGameSessionQueues` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGameSessionQueues` | `xAmzTargetDescribeGameSessionQueuesSchema` | `src/models/xamz-target-describe-game-session-queues.ts` |

### describeGameSessions

- **Signature**: `describeGameSessions(request: AmazonGamelift.DescribeGameSessionsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeGameSessionsError>`
- **Wire**: `POST /#DescribeGameSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeGameSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeGameSessionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeGameSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeGameSessions` | `xAmzTargetDescribeGameSessionsSchema` | `src/models/xamz-target-describe-game-sessions.ts` |

### describeInstances

- **Signature**: `describeInstances(request: AmazonGamelift.DescribeInstancesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeInstancesError>`
- **Wire**: `POST /#DescribeInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeInstances` | `xAmzTargetDescribeInstancesSchema` | `src/models/xamz-target-describe-instances.ts` |

### describeMatchmaking

- **Signature**: `describeMatchmaking(request: AmazonGamelift.DescribeMatchmakingRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeMatchmakingError>`
- **Wire**: `POST /#DescribeMatchmaking`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeMatchmakingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeMatchmakingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMatchmaking` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMatchmaking` | `xAmzTargetDescribeMatchmakingSchema` | `src/models/xamz-target-describe-matchmaking.ts` |

### describeMatchmakingConfigurations

- **Signature**: `describeMatchmakingConfigurations(request: AmazonGamelift.DescribeMatchmakingConfigurationsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeMatchmakingConfigurationsError>`
- **Wire**: `POST /#DescribeMatchmakingConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeMatchmakingConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeMatchmakingConfigurationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMatchmakingConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMatchmakingConfigurations` | `xAmzTargetDescribeMatchmakingConfigurationsSchema` | `src/models/xamz-target-describe-matchmaking-configurations.ts` |

### describeMatchmakingRuleSets

- **Signature**: `describeMatchmakingRuleSets(request: AmazonGamelift.DescribeMatchmakingRuleSetsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeMatchmakingRuleSetsError>`
- **Wire**: `POST /#DescribeMatchmakingRuleSets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeMatchmakingRuleSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeMatchmakingRuleSetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMatchmakingRuleSets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMatchmakingRuleSets` | `xAmzTargetDescribeMatchmakingRuleSetsSchema` | `src/models/xamz-target-describe-matchmaking-rule-sets.ts` |

### describePlayerSessions

- **Signature**: `describePlayerSessions(request: AmazonGamelift.DescribePlayerSessionsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribePlayerSessionsError>`
- **Wire**: `POST /#DescribePlayerSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribePlayerSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribePlayerSessionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePlayerSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePlayerSessions` | `xAmzTargetDescribePlayerSessionsSchema` | `src/models/xamz-target-describe-player-sessions.ts` |

### describeRuntimeConfiguration

- **Signature**: `describeRuntimeConfiguration(request: AmazonGamelift.DescribeRuntimeConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeRuntimeConfigurationError>`
- **Wire**: `POST /#DescribeRuntimeConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeRuntimeConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeRuntimeConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRuntimeConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRuntimeConfiguration` | `xAmzTargetDescribeRuntimeConfigurationSchema` | `src/models/xamz-target-describe-runtime-configuration.ts` |

### describeScalingPolicies

- **Signature**: `describeScalingPolicies(request: AmazonGamelift.DescribeScalingPoliciesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeScalingPoliciesError>`
- **Wire**: `POST /#DescribeScalingPolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeScalingPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeScalingPoliciesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeScalingPolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeScalingPolicies` | `xAmzTargetDescribeScalingPoliciesSchema` | `src/models/xamz-target-describe-scaling-policies.ts` |

### describeScript

- **Signature**: `describeScript(request: AmazonGamelift.DescribeScriptRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeScriptError>`
- **Wire**: `POST /#DescribeScript`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeScriptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeScriptRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeScript` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeScript` | `xAmzTargetDescribeScriptSchema` | `src/models/xamz-target-describe-script.ts` |

### describeVpcPeeringAuthorizations

- **Signature**: `describeVpcPeeringAuthorizations(request: AmazonGamelift.DescribeVpcPeeringAuthorizationsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeVpcPeeringAuthorizationsError>`
- **Wire**: `POST /#DescribeVpcPeeringAuthorizations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeVpcPeeringAuthorizationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeVpcPeeringAuthorizationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeVpcPeeringAuthorizations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeVpcPeeringAuthorizations` | `xAmzTargetDescribeVpcPeeringAuthorizationsSchema` | `src/models/xamz-target-describe-vpc-peering-authorizations.ts` |

### describeVpcPeeringConnections

- **Signature**: `describeVpcPeeringConnections(request: AmazonGamelift.DescribeVpcPeeringConnectionsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.DescribeVpcPeeringConnectionsError>`
- **Wire**: `POST /#DescribeVpcPeeringConnections`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.DescribeVpcPeeringConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.DescribeVpcPeeringConnectionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeVpcPeeringConnections` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeVpcPeeringConnections` | `xAmzTargetDescribeVpcPeeringConnectionsSchema` | `src/models/xamz-target-describe-vpc-peering-connections.ts` |

### getComputeAccess

- **Signature**: `getComputeAccess(request: AmazonGamelift.GetComputeAccessRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.GetComputeAccessError>`
- **Wire**: `POST /#GetComputeAccess`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.GetComputeAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.GetComputeAccessRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetComputeAccess` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetComputeAccess` | `xAmzTargetGetComputeAccessSchema` | `src/models/xamz-target-get-compute-access.ts` |

### getComputeAuthToken

- **Signature**: `getComputeAuthToken(request: AmazonGamelift.GetComputeAuthTokenRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.GetComputeAuthTokenError>`
- **Wire**: `POST /#GetComputeAuthToken`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.GetComputeAuthTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.GetComputeAuthTokenRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetComputeAuthToken` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetComputeAuthToken` | `xAmzTargetGetComputeAuthTokenSchema` | `src/models/xamz-target-get-compute-auth-token.ts` |

### getGameSessionLogUrl

- **Signature**: `getGameSessionLogUrl(request: AmazonGamelift.GetGameSessionLogUrlRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.GetGameSessionLogUrlError>`
- **Wire**: `POST /#GetGameSessionLogUrl`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.GetGameSessionLogUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.GetGameSessionLogUrlRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetGameSessionLogUrl` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetGameSessionLogUrl` | `xAmzTargetGetGameSessionLogUrlSchema` | `src/models/xamz-target-get-game-session-log-url.ts` |

### getInstanceAccess

- **Signature**: `getInstanceAccess(request: AmazonGamelift.GetInstanceAccessRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.GetInstanceAccessError>`
- **Wire**: `POST /#GetInstanceAccess`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.GetInstanceAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.GetInstanceAccessRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInstanceAccess` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInstanceAccess` | `xAmzTargetGetInstanceAccessSchema` | `src/models/xamz-target-get-instance-access.ts` |

### listAliases

- **Signature**: `listAliases(request: AmazonGamelift.ListAliasesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ListAliasesError>`
- **Wire**: `POST /#ListAliases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ListAliasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ListAliasesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAliases` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAliases` | `xAmzTargetListAliasesSchema` | `src/models/xamz-target-list-aliases.ts` |

### listBuilds

- **Signature**: `listBuilds(request: AmazonGamelift.ListBuildsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ListBuildsError>`
- **Wire**: `POST /#ListBuilds`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ListBuildsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ListBuildsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBuilds` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBuilds` | `xAmzTargetListBuildsSchema` | `src/models/xamz-target-list-builds.ts` |

### listCompute

- **Signature**: `listCompute(request: AmazonGamelift.ListComputeRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ListComputeError>`
- **Wire**: `POST /#ListCompute`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ListComputeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ListComputeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCompute` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCompute` | `xAmzTargetListComputeSchema` | `src/models/xamz-target-list-compute.ts` |

### listFleets

- **Signature**: `listFleets(request: AmazonGamelift.ListFleetsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ListFleetsError>`
- **Wire**: `POST /#ListFleets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ListFleetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ListFleetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFleets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFleets` | `xAmzTargetListFleetsSchema` | `src/models/xamz-target-list-fleets.ts` |

### listGameServerGroups

- **Signature**: `listGameServerGroups(request: AmazonGamelift.ListGameServerGroupsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ListGameServerGroupsError>`
- **Wire**: `POST /#ListGameServerGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ListGameServerGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ListGameServerGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGameServerGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGameServerGroups` | `xAmzTargetListGameServerGroupsSchema` | `src/models/xamz-target-list-game-server-groups.ts` |

### listGameServers

- **Signature**: `listGameServers(request: AmazonGamelift.ListGameServersRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ListGameServersError>`
- **Wire**: `POST /#ListGameServers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ListGameServersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ListGameServersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListGameServers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListGameServers` | `xAmzTargetListGameServersSchema` | `src/models/xamz-target-list-game-servers.ts` |

### listLocations

- **Signature**: `listLocations(request: AmazonGamelift.ListLocationsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ListLocationsError>`
- **Wire**: `POST /#ListLocations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ListLocationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ListLocationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLocations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLocations` | `xAmzTargetListLocationsSchema` | `src/models/xamz-target-list-locations.ts` |

### listScripts

- **Signature**: `listScripts(request: AmazonGamelift.ListScriptsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ListScriptsError>`
- **Wire**: `POST /#ListScripts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ListScriptsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ListScriptsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListScripts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListScripts` | `xAmzTargetListScriptsSchema` | `src/models/xamz-target-list-scripts.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AmazonGamelift.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listTagsForResource2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource2(request: AmazonGamelift.ListTagsForResource2Request, options?: RequestOptions): ApiPromise<GameliftstreamsListTagsForResourceResponse, AmazonGamelift.ListTagsForResource2Error>`
- **Wire**: `GET /tags/{ResourceArn}`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GameliftstreamsListTagsForResourceResponse`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ListTagsForResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ListTagsForResource2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GameliftstreamsListTagsForResourceResponse` | `gameliftstreamsListTagsForResourceResponseSchema` | `src/models/gameliftstreams-list-tags-for-resource-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putScalingPolicy

- **Signature**: `putScalingPolicy(request: AmazonGamelift.PutScalingPolicyRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.PutScalingPolicyError>`
- **Wire**: `POST /#PutScalingPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.PutScalingPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.PutScalingPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutScalingPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutScalingPolicy` | `xAmzTargetPutScalingPolicySchema` | `src/models/xamz-target-put-scaling-policy.ts` |

### registerCompute

- **Signature**: `registerCompute(request: AmazonGamelift.RegisterComputeRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.RegisterComputeError>`
- **Wire**: `POST /#RegisterCompute`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.RegisterComputeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.RegisterComputeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterCompute` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterCompute` | `xAmzTargetRegisterComputeSchema` | `src/models/xamz-target-register-compute.ts` |

### registerGameServer

- **Signature**: `registerGameServer(request: AmazonGamelift.RegisterGameServerRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.RegisterGameServerError>`
- **Wire**: `POST /#RegisterGameServer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.RegisterGameServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.RegisterGameServerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterGameServer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterGameServer` | `xAmzTargetRegisterGameServerSchema` | `src/models/xamz-target-register-game-server.ts` |

### requestUploadCredentials

- **Signature**: `requestUploadCredentials(request: AmazonGamelift.RequestUploadCredentialsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.RequestUploadCredentialsError>`
- **Wire**: `POST /#RequestUploadCredentials`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.RequestUploadCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.RequestUploadCredentialsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRequestUploadCredentials` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRequestUploadCredentials` | `xAmzTargetRequestUploadCredentialsSchema` | `src/models/xamz-target-request-upload-credentials.ts` |

### resolveAlias

- **Signature**: `resolveAlias(request: AmazonGamelift.ResolveAliasRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ResolveAliasError>`
- **Wire**: `POST /#ResolveAlias`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ResolveAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ResolveAliasRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetResolveAlias` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetResolveAlias` | `xAmzTargetResolveAliasSchema` | `src/models/xamz-target-resolve-alias.ts` |

### resumeGameServerGroup

- **Signature**: `resumeGameServerGroup(request: AmazonGamelift.ResumeGameServerGroupRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ResumeGameServerGroupError>`
- **Wire**: `POST /#ResumeGameServerGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ResumeGameServerGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ResumeGameServerGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetResumeGameServerGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetResumeGameServerGroup` | `xAmzTargetResumeGameServerGroupSchema` | `src/models/xamz-target-resume-game-server-group.ts` |

### searchGameSessions

- **Signature**: `searchGameSessions(request: AmazonGamelift.SearchGameSessionsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.SearchGameSessionsError>`
- **Wire**: `POST /#SearchGameSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.SearchGameSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.SearchGameSessionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSearchGameSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSearchGameSessions` | `xAmzTargetSearchGameSessionsSchema` | `src/models/xamz-target-search-game-sessions.ts` |

### startFleetActions

- **Signature**: `startFleetActions(request: AmazonGamelift.StartFleetActionsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.StartFleetActionsError>`
- **Wire**: `POST /#StartFleetActions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.StartFleetActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.StartFleetActionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartFleetActions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartFleetActions` | `xAmzTargetStartFleetActionsSchema` | `src/models/xamz-target-start-fleet-actions.ts` |

### startGameSessionPlacement

- **Signature**: `startGameSessionPlacement(request: AmazonGamelift.StartGameSessionPlacementRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.StartGameSessionPlacementError>`
- **Wire**: `POST /#StartGameSessionPlacement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.StartGameSessionPlacementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.StartGameSessionPlacementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartGameSessionPlacement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartGameSessionPlacement` | `xAmzTargetStartGameSessionPlacementSchema` | `src/models/xamz-target-start-game-session-placement.ts` |

### startMatchBackfill

- **Signature**: `startMatchBackfill(request: AmazonGamelift.StartMatchBackfillRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.StartMatchBackfillError>`
- **Wire**: `POST /#StartMatchBackfill`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.StartMatchBackfillError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.StartMatchBackfillRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartMatchBackfill` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartMatchBackfill` | `xAmzTargetStartMatchBackfillSchema` | `src/models/xamz-target-start-match-backfill.ts` |

### startMatchmaking

- **Signature**: `startMatchmaking(request: AmazonGamelift.StartMatchmakingRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.StartMatchmakingError>`
- **Wire**: `POST /#StartMatchmaking`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.StartMatchmakingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.StartMatchmakingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartMatchmaking` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartMatchmaking` | `xAmzTargetStartMatchmakingSchema` | `src/models/xamz-target-start-matchmaking.ts` |

### stopFleetActions

- **Signature**: `stopFleetActions(request: AmazonGamelift.StopFleetActionsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.StopFleetActionsError>`
- **Wire**: `POST /#StopFleetActions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.StopFleetActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.StopFleetActionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopFleetActions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopFleetActions` | `xAmzTargetStopFleetActionsSchema` | `src/models/xamz-target-stop-fleet-actions.ts` |

### stopGameSessionPlacement

- **Signature**: `stopGameSessionPlacement(request: AmazonGamelift.StopGameSessionPlacementRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.StopGameSessionPlacementError>`
- **Wire**: `POST /#StopGameSessionPlacement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.StopGameSessionPlacementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.StopGameSessionPlacementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopGameSessionPlacement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopGameSessionPlacement` | `xAmzTargetStopGameSessionPlacementSchema` | `src/models/xamz-target-stop-game-session-placement.ts` |

### stopMatchmaking

- **Signature**: `stopMatchmaking(request: AmazonGamelift.StopMatchmakingRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.StopMatchmakingError>`
- **Wire**: `POST /#StopMatchmaking`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.StopMatchmakingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.StopMatchmakingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopMatchmaking` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopMatchmaking` | `xAmzTargetStopMatchmakingSchema` | `src/models/xamz-target-stop-matchmaking.ts` |

### suspendGameServerGroup

- **Signature**: `suspendGameServerGroup(request: AmazonGamelift.SuspendGameServerGroupRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.SuspendGameServerGroupError>`
- **Wire**: `POST /#SuspendGameServerGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.SuspendGameServerGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.SuspendGameServerGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSuspendGameServerGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSuspendGameServerGroup` | `xAmzTargetSuspendGameServerGroupSchema` | `src/models/xamz-target-suspend-game-server-group.ts` |

### tagResource

- **Signature**: `tagResource(request: AmazonGamelift.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### tagResource2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource2(request: AmazonGamelift.TagResource2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, AmazonGamelift.TagResource2Error>`
- **Wire**: `POST /tags/{ResourceArn}`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.TagResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.TagResource2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### untagResource

- **Signature**: `untagResource(request: AmazonGamelift.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### untagResource2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource2(request: AmazonGamelift.UntagResource2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, AmazonGamelift.UntagResource2Error>`
- **Wire**: `DELETE /tags/{ResourceArn}`
- **Auth**: `sigv4Gameliftstreams`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UntagResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UntagResource2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `tagKeys` | `query` | — | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAlias

- **Signature**: `updateAlias(request: AmazonGamelift.UpdateAliasRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateAliasError>`
- **Wire**: `POST /#UpdateAlias`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateAliasRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAlias` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAlias` | `xAmzTargetUpdateAliasSchema` | `src/models/xamz-target-update-alias.ts` |

### updateBuild

- **Signature**: `updateBuild(request: AmazonGamelift.UpdateBuildRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateBuildError>`
- **Wire**: `POST /#UpdateBuild`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateBuildError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateBuildRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateBuild` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateBuild` | `xAmzTargetUpdateBuildSchema` | `src/models/xamz-target-update-build.ts` |

### updateFleetAttributes

- **Signature**: `updateFleetAttributes(request: AmazonGamelift.UpdateFleetAttributesRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateFleetAttributesError>`
- **Wire**: `POST /#UpdateFleetAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateFleetAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateFleetAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFleetAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFleetAttributes` | `xAmzTargetUpdateFleetAttributesSchema` | `src/models/xamz-target-update-fleet-attributes.ts` |

### updateFleetCapacity

- **Signature**: `updateFleetCapacity(request: AmazonGamelift.UpdateFleetCapacityRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateFleetCapacityError>`
- **Wire**: `POST /#UpdateFleetCapacity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateFleetCapacityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateFleetCapacityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFleetCapacity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFleetCapacity` | `xAmzTargetUpdateFleetCapacitySchema` | `src/models/xamz-target-update-fleet-capacity.ts` |

### updateFleetPortSettings

- **Signature**: `updateFleetPortSettings(request: AmazonGamelift.UpdateFleetPortSettingsRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateFleetPortSettingsError>`
- **Wire**: `POST /#UpdateFleetPortSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateFleetPortSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateFleetPortSettingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFleetPortSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFleetPortSettings` | `xAmzTargetUpdateFleetPortSettingsSchema` | `src/models/xamz-target-update-fleet-port-settings.ts` |

### updateGameServer

- **Signature**: `updateGameServer(request: AmazonGamelift.UpdateGameServerRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateGameServerError>`
- **Wire**: `POST /#UpdateGameServer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateGameServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateGameServerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateGameServer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateGameServer` | `xAmzTargetUpdateGameServerSchema` | `src/models/xamz-target-update-game-server.ts` |

### updateGameServerGroup

- **Signature**: `updateGameServerGroup(request: AmazonGamelift.UpdateGameServerGroupRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateGameServerGroupError>`
- **Wire**: `POST /#UpdateGameServerGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateGameServerGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateGameServerGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateGameServerGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateGameServerGroup` | `xAmzTargetUpdateGameServerGroupSchema` | `src/models/xamz-target-update-game-server-group.ts` |

### updateGameSession

- **Signature**: `updateGameSession(request: AmazonGamelift.UpdateGameSessionRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateGameSessionError>`
- **Wire**: `POST /#UpdateGameSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateGameSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateGameSessionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateGameSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateGameSession` | `xAmzTargetUpdateGameSessionSchema` | `src/models/xamz-target-update-game-session.ts` |

### updateGameSessionQueue

- **Signature**: `updateGameSessionQueue(request: AmazonGamelift.UpdateGameSessionQueueRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateGameSessionQueueError>`
- **Wire**: `POST /#UpdateGameSessionQueue`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateGameSessionQueueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateGameSessionQueueRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateGameSessionQueue` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateGameSessionQueue` | `xAmzTargetUpdateGameSessionQueueSchema` | `src/models/xamz-target-update-game-session-queue.ts` |

### updateMatchmakingConfiguration

- **Signature**: `updateMatchmakingConfiguration(request: AmazonGamelift.UpdateMatchmakingConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateMatchmakingConfigurationError>`
- **Wire**: `POST /#UpdateMatchmakingConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateMatchmakingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateMatchmakingConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateMatchmakingConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateMatchmakingConfiguration` | `xAmzTargetUpdateMatchmakingConfigurationSchema` | `src/models/xamz-target-update-matchmaking-configuration.ts` |

### updateRuntimeConfiguration

- **Signature**: `updateRuntimeConfiguration(request: AmazonGamelift.UpdateRuntimeConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateRuntimeConfigurationError>`
- **Wire**: `POST /#UpdateRuntimeConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateRuntimeConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateRuntimeConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRuntimeConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRuntimeConfiguration` | `xAmzTargetUpdateRuntimeConfigurationSchema` | `src/models/xamz-target-update-runtime-configuration.ts` |

### updateScript

- **Signature**: `updateScript(request: AmazonGamelift.UpdateScriptRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.UpdateScriptError>`
- **Wire**: `POST /#UpdateScript`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.UpdateScriptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.UpdateScriptRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateScript` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateScript` | `xAmzTargetUpdateScriptSchema` | `src/models/xamz-target-update-script.ts` |

### validateMatchmakingRuleSet

- **Signature**: `validateMatchmakingRuleSet(request: AmazonGamelift.ValidateMatchmakingRuleSetRequest, options?: RequestOptions): ApiPromise<undefined, AmazonGamelift.ValidateMatchmakingRuleSetError>`
- **Wire**: `POST /#ValidateMatchmakingRuleSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `AmazonGamelift.ValidateMatchmakingRuleSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonGamelift.ValidateMatchmakingRuleSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetValidateMatchmakingRuleSet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetValidateMatchmakingRuleSet` | `xAmzTargetValidateMatchmakingRuleSetSchema` | `src/models/xamz-target-validate-matchmaking-rule-set.ts` |

