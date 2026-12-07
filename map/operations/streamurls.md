<!-- Generated file — do not edit; regenerated with the SDK. -->

# Streamurls — operations

Accessor: `client.streamurls` · Source: `src/resources/streamurls.ts` · 3 operations · Request and error types: namespace `Streamurls`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-gamelift`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStreamUrl

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createStreamUrl(request: Streamurls.CreateStreamUrlRequest, options?: RequestOptions): ApiPromise<CreateStreamUrlOutput, Streamurls.CreateStreamUrlError>`
- **Wire**: `POST /streamgroups/{Identifier}/streamurls`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateStreamUrlOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Streamurls.CreateStreamUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"gameliftstreamsConflictException"` [409] `GameliftstreamsConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streamurls.CreateStreamUrlRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `body` | `body` | — | `StreamgroupsStreamurlsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StreamgroupsStreamurlsRequest` | `streamgroupsStreamurlsRequestSchema` | `src/models/streamgroups-streamurls-request.ts` |
| `CreateStreamUrlOutput` | `createStreamUrlOutputSchema` | `src/models/create-stream-url-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `GameliftstreamsConflictException` | `gameliftstreamsConflictExceptionSchema` | `src/models/gameliftstreams-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getStreamUrl

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStreamUrl(request: Streamurls.GetStreamUrlRequest, options?: RequestOptions): ApiPromise<GetStreamUrlOutput, Streamurls.GetStreamUrlError>`
- **Wire**: `GET /streamgroups/{Identifier}/streamurls/{StreamUrlIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetStreamUrlOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Streamurls.GetStreamUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streamurls.GetStreamUrlRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `identifier` | `path` | `Identifier` | `string` | yes |
| `streamUrlIdentifier` | `path` | `StreamUrlIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStreamUrlOutput` | `getStreamUrlOutputSchema` | `src/models/get-stream-url-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listStreamUrls

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listStreamUrls(request?: Streamurls.ListStreamUrlsRequest, options?: RequestOptions): ApiPromise<ListStreamUrlsOutput, Streamurls.ListStreamUrlsError>`
- **Wire**: `GET /streamurls`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListStreamUrlsOutput`
- **Error**: `AmazonGameliftError` with `kind: "api"`, an instance of `Streamurls.ListStreamUrlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streamurls.ListStreamUrlsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `status` | `query` | `Status` | `StatusListStreamUrls` | no |
| `streamGroupIdentifier` | `query` | `StreamGroupIdentifier` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListStreamUrls` | `statusListStreamUrlsSchema` | `src/models/status-list-stream-urls.ts` |
| `ListStreamUrlsOutput` | `listStreamUrlsOutputSchema` | `src/models/list-stream-urls-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

