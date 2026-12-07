<!-- Generated file — do not edit; regenerated with the SDK. -->

# Applications — operations

Accessor: `client.applications` · Source: `src/resources/applications.ts` · 5 operations · Request and error types: namespace `Applications`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-gamelift`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApplication

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createApplication(request?: Applications.CreateApplicationRequest, options?: RequestOptions): ApiPromise<CreateApplicationOutput, Applications.CreateApplicationError>`
- **Wire**: `POST /applications`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateApplicationOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Applications.CreateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"gameliftstreamsConflictException"` [409] `GameliftstreamsConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.CreateApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApplicationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsRequest` | `applicationsRequestSchema` | `src/models/applications-request.ts` |
| `CreateApplicationOutput` | `createApplicationOutputSchema` | `src/models/create-application-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `GameliftstreamsConflictException` | `gameliftstreamsConflictExceptionSchema` | `src/models/gameliftstreams-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteApplication

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteApplication(request: Applications.DeleteApplicationRequest, options?: RequestOptions): ApiPromise<string, Applications.DeleteApplicationError>`
- **Wire**: `DELETE /applications/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Applications.DeleteApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"gameliftstreamsConflictException"` [409] `GameliftstreamsConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.DeleteApplicationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `GameliftstreamsConflictException` | `gameliftstreamsConflictExceptionSchema` | `src/models/gameliftstreams-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getApplication

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getApplication(request: Applications.GetApplicationRequest, options?: RequestOptions): ApiPromise<GetApplicationOutput, Applications.GetApplicationError>`
- **Wire**: `GET /applications/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetApplicationOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Applications.GetApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetApplicationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetApplicationOutput` | `getApplicationOutputSchema` | `src/models/get-application-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listApplications

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listApplications(request?: Applications.ListApplicationsRequest, options?: RequestOptions): ApiPromise<ListApplicationsOutput, Applications.ListApplicationsError>`
- **Wire**: `GET /applications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListApplicationsOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Applications.ListApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListApplicationsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListApplicationsOutput` | `listApplicationsOutputSchema` | `src/models/list-applications-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateApplication

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateApplication(request: Applications.UpdateApplicationRequest, options?: RequestOptions): ApiPromise<UpdateApplicationOutput, Applications.UpdateApplicationError>`
- **Wire**: `PATCH /applications/{Identifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateApplicationOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Applications.UpdateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.UpdateApplicationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `ApplicationsRequestUpdateApplication` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsRequestUpdateApplication` | `applicationsRequestUpdateApplicationSchema` | `src/models/applications-request-update-application.ts` |
| `UpdateApplicationOutput` | `updateApplicationOutputSchema` | `src/models/update-application-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

