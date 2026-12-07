<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContainerFleetApi — operations

Accessor: `client.containerFleetApi` · Source: `src/resources/container-fleet-api.ts` · 5 operations · Request and error types: namespace `ContainerFleetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-gamelift`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContainerFleet

- **Signature**: `createContainerFleet(request: ContainerFleetApi.CreateContainerFleetRequest, options?: RequestOptions): ApiPromise<undefined, ContainerFleetApi.CreateContainerFleetError>`
- **Wire**: `POST /#CreateContainerFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `ContainerFleetApi.CreateContainerFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerFleetApi.CreateContainerFleetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonGameLiftContainerFleetApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonGameLiftContainerFleetApi` | `xAmzTargetAmazonGameLiftContainerFleetApiSchema` | `src/models/xamz-target-amazon-game-lift-container-fleet-api.ts` |

### deleteContainerFleet

- **Signature**: `deleteContainerFleet(request: ContainerFleetApi.DeleteContainerFleetRequest, options?: RequestOptions): ApiPromise<undefined, ContainerFleetApi.DeleteContainerFleetError>`
- **Wire**: `POST /#DeleteContainerFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `ContainerFleetApi.DeleteContainerFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerFleetApi.DeleteContainerFleetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteContainerFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteContainerFleet` | `xAmzTargetDeleteContainerFleetSchema` | `src/models/xamz-target-delete-container-fleet.ts` |

### describeContainerFleet

- **Signature**: `describeContainerFleet(request: ContainerFleetApi.DescribeContainerFleetRequest, options?: RequestOptions): ApiPromise<undefined, ContainerFleetApi.DescribeContainerFleetError>`
- **Wire**: `POST /#DescribeContainerFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `ContainerFleetApi.DescribeContainerFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerFleetApi.DescribeContainerFleetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeContainerFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeContainerFleet` | `xAmzTargetDescribeContainerFleetSchema` | `src/models/xamz-target-describe-container-fleet.ts` |

### listContainerFleets

- **Signature**: `listContainerFleets(request: ContainerFleetApi.ListContainerFleetsRequest, options?: RequestOptions): ApiPromise<undefined, ContainerFleetApi.ListContainerFleetsError>`
- **Wire**: `POST /#ListContainerFleets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `ContainerFleetApi.ListContainerFleetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerFleetApi.ListContainerFleetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContainerFleets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContainerFleets` | `xAmzTargetListContainerFleetsSchema` | `src/models/xamz-target-list-container-fleets.ts` |

### updateContainerFleet

- **Signature**: `updateContainerFleet(request: ContainerFleetApi.UpdateContainerFleetRequest, options?: RequestOptions): ApiPromise<undefined, ContainerFleetApi.UpdateContainerFleetError>`
- **Wire**: `POST /#UpdateContainerFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `ContainerFleetApi.UpdateContainerFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerFleetApi.UpdateContainerFleetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateContainerFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateContainerFleet` | `xAmzTargetUpdateContainerFleetSchema` | `src/models/xamz-target-update-container-fleet.ts` |

