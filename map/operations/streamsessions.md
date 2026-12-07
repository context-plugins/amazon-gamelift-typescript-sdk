<!-- Generated file — do not edit; regenerated with the SDK. -->

# Streamsessions — operations

Accessor: `client.streamsessions` · Source: `src/resources/streamsessions.ts` · 5 operations · Request and error types: namespace `Streamsessions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-gamelift`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getStreamSession

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStreamSession(request: Streamsessions.GetStreamSessionRequest, options?: RequestOptions): ApiPromise<GetStreamSessionOutput, Streamsessions.GetStreamSessionError>`
- **Wire**: `GET /streamgroups/{Identifier}/streamsessions/{StreamSessionIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetStreamSessionOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Streamsessions.GetStreamSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streamsessions.GetStreamSessionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `streamSessionIdentifier` | `path` | `StreamSessionIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStreamSessionOutput` | `getStreamSessionOutputSchema` | `src/models/get-stream-session-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listStreamSessions

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listStreamSessions(request: Streamsessions.ListStreamSessionsRequest, options?: RequestOptions): ApiPromise<ListStreamSessionsOutput, Streamsessions.ListStreamSessionsError>`
- **Wire**: `GET /streamgroups/{Identifier}/streamsessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListStreamSessionsOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Streamsessions.ListStreamSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streamsessions.ListStreamSessionsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `status` | `query` | `Status` | `StatusActive` | no |
| `exportFilesStatus` | `query` | `ExportFilesStatus` | `ExportFilesStatus` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusActive` | `statusActiveSchema` | `src/models/status-active.ts` |
| `ExportFilesStatus` | `exportFilesStatusSchema` | `src/models/export-files-status.ts` |
| `ListStreamSessionsOutput` | `listStreamSessionsOutputSchema` | `src/models/list-stream-sessions-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listStreamSessionsByAccount

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listStreamSessionsByAccount(request?: Streamsessions.ListStreamSessionsByAccountRequest, options?: RequestOptions): ApiPromise<ListStreamSessionsByAccountOutput, Streamsessions.ListStreamSessionsByAccountError>`
- **Wire**: `GET /streamsessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListStreamSessionsByAccountOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Streamsessions.ListStreamSessionsByAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streamsessions.ListStreamSessionsByAccountRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `status` | `query` | `Status` | `StatusActive` | no |
| `exportFilesStatus` | `query` | `ExportFilesStatus` | `ExportFilesStatus` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusActive` | `statusActiveSchema` | `src/models/status-active.ts` |
| `ExportFilesStatus` | `exportFilesStatusSchema` | `src/models/export-files-status.ts` |
| `ListStreamSessionsByAccountOutput` | `listStreamSessionsByAccountOutputSchema` | `src/models/list-stream-sessions-by-account-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startStreamSession

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startStreamSession(request: Streamsessions.StartStreamSessionRequest, options?: RequestOptions): ApiPromise<StartStreamSessionOutput, Streamsessions.StartStreamSessionError>`
- **Wire**: `POST /streamgroups/{Identifier}/streamsessions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartStreamSessionOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Streamsessions.StartStreamSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"gameliftstreamsConflictException"` [409] `GameliftstreamsConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streamsessions.StartStreamSessionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `StreamgroupsStreamsessionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamgroupsStreamsessionsRequest` | `streamgroupsStreamsessionsRequestSchema` | `src/models/streamgroups-streamsessions-request.ts` |
| `StartStreamSessionOutput` | `startStreamSessionOutputSchema` | `src/models/start-stream-session-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `GameliftstreamsConflictException` | `gameliftstreamsConflictExceptionSchema` | `src/models/gameliftstreams-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### terminateStreamSession

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `terminateStreamSession(request: Streamsessions.TerminateStreamSessionRequest, options?: RequestOptions): ApiPromise<string, Streamsessions.TerminateStreamSessionError>`
- **Wire**: `DELETE /streamgroups/{Identifier}/streamsessions/{StreamSessionIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Streamsessions.TerminateStreamSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streamsessions.TerminateStreamSessionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `streamSessionIdentifier` | `path` | `StreamSessionIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

