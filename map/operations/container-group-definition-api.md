<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContainerGroupDefinitionApi — operations

Accessor: `client.containerGroupDefinitionApi` · Source: `src/resources/container-group-definition-api.ts` · 5 operations · Request and error types: namespace `ContainerGroupDefinitionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-gamelift`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContainerGroupDefinition

- **Signature**: `createContainerGroupDefinition(request: ContainerGroupDefinitionApi.CreateContainerGroupDefinitionRequest, options?: RequestOptions): ApiPromise<undefined, ContainerGroupDefinitionApi.CreateContainerGroupDefinitionError>`
- **Wire**: `POST /#CreateContainerGroupDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `ContainerGroupDefinitionApi.CreateContainerGroupDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerGroupDefinitionApi.CreateContainerGroupDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonGameLiftContainerGroupDefinitionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonGameLiftContainerGroupDefinitionApi` | `xAmzTargetAmazonGameLiftContainerGroupDefinitionApiSchema` | `src/models/xamz-target-amazon-game-lift-container-group-definition-api.ts` |

### deleteContainerGroupDefinition

- **Signature**: `deleteContainerGroupDefinition(request: ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionRequest, options?: RequestOptions): ApiPromise<undefined, ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionError>`
- **Wire**: `POST /#DeleteContainerGroupDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteContainerGroupDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteContainerGroupDefinition` | `xAmzTargetDeleteContainerGroupDefinitionSchema` | `src/models/xamz-target-delete-container-group-definition.ts` |

### describeContainerGroupDefinition

- **Signature**: `describeContainerGroupDefinition(request: ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionRequest, options?: RequestOptions): ApiPromise<undefined, ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionError>`
- **Wire**: `POST /#DescribeContainerGroupDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeContainerGroupDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeContainerGroupDefinition` | `xAmzTargetDescribeContainerGroupDefinitionSchema` | `src/models/xamz-target-describe-container-group-definition.ts` |

### listContainerGroupDefinitions

- **Signature**: `listContainerGroupDefinitions(request: ContainerGroupDefinitionApi.ListContainerGroupDefinitionsRequest, options?: RequestOptions): ApiPromise<undefined, ContainerGroupDefinitionApi.ListContainerGroupDefinitionsError>`
- **Wire**: `POST /#ListContainerGroupDefinitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `ContainerGroupDefinitionApi.ListContainerGroupDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerGroupDefinitionApi.ListContainerGroupDefinitionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContainerGroupDefinitions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContainerGroupDefinitions` | `xAmzTargetListContainerGroupDefinitionsSchema` | `src/models/xamz-target-list-container-group-definitions.ts` |

### updateContainerGroupDefinition

- **Signature**: `updateContainerGroupDefinition(request: ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionRequest, options?: RequestOptions): ApiPromise<undefined, ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionError>`
- **Wire**: `POST /#UpdateContainerGroupDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateContainerGroupDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateContainerGroupDefinition` | `xAmzTargetUpdateContainerGroupDefinitionSchema` | `src/models/xamz-target-update-container-group-definition.ts` |

