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
  createStreamUrlOutputSchema,
  type CreateStreamUrlOutput,
} from "../models/create-stream-url-output.js";
import {
  gameliftstreamsConflictExceptionSchema,
  type GameliftstreamsConflictException,
} from "../models/gameliftstreams-conflict-exception.js";
import { getStreamUrlOutputSchema, type GetStreamUrlOutput } from "../models/get-stream-url-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listStreamUrlsOutputSchema, type ListStreamUrlsOutput } from "../models/list-stream-urls-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { statusListStreamUrlsSchema, type StatusListStreamUrls } from "../models/status-list-stream-urls.js";
import {
  streamgroupsStreamurlsRequestSchema,
  type StreamgroupsStreamurlsRequest,
} from "../models/streamgroups-streamurls-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Streamurls {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Stream Url
   *
   * @remarks
   * Creates a stream URL that grants temporary access to a stream session in a web browser without
   * requiring an Amazon Web Services account or client integration. You can use the stream URL to
   * start a stream session up to the number of times set by UsageLimit, until it expires after
   * UrlExpiresAfterMinutes. Each successful use starts a new stream session. To make the request
   * idempotent, provide a ClientToken.
   *
   * @returns Success
   *
   * @throws {@link Streamurls.CreateStreamUrlError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createStreamUrl(
    request: Streamurls.CreateStreamUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateStreamUrlOutput, Streamurls.CreateStreamUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}/streamurls"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamgroupsStreamurlsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createStreamUrlOutputSchema },
        errorFactory: Streamurls.CreateStreamUrlError,
      },
      options,
    );
  }

  /**
   * Get Stream Url
   *
   * @remarks
   * Retrieves properties for a stream URL, including its current status, usage, and the stream
   * sessions started through it. If you delete the stream group or application that backs the
   * stream URL, this operation updates the status of the stream URL to REVOKED.
   *
   * @returns Success
   *
   * @throws {@link Streamurls.GetStreamUrlError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStreamUrl(
    request: Streamurls.GetStreamUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<GetStreamUrlOutput, Streamurls.GetStreamUrlError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}/streamurls/{StreamUrlIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Identifier", value: request.identifier, schema: s.string() },
          { name: "StreamUrlIdentifier", value: request.streamUrlIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getStreamUrlOutputSchema },
        errorFactory: Streamurls.GetStreamUrlError,
      },
      options,
    );
  }

  /**
   * List Stream Urls
   *
   * @remarks
   * Retrieves a list of the stream URLs in the current Amazon Web Services Region for your Amazon
   * Web Services account. You can filter the results by status or by stream group. Use the
   * pagination parameters to retrieve results as a set of sequential pages. If you delete the
   * stream group or application that backs a stream URL, this operation updates that stream URL's
   * status to REVOKED.
   *
   * @returns Success
   *
   * @throws {@link Streamurls.ListStreamUrlsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listStreamUrls(
    request: Streamurls.ListStreamUrlsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListStreamUrlsOutput, Streamurls.ListStreamUrlsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/streamurls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "Status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListStreamUrlsSchema)),
          },
          {
            name: "StreamGroupIdentifier",
            value: request.streamGroupIdentifier,
            schema: s.optional(s.string()),
          },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listStreamUrlsOutputSchema },
        errorFactory: Streamurls.ListStreamUrlsError,
      },
      options,
    );
  }
}

export namespace Streamurls {
  export type CreateStreamUrlRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example
     * ID: sg-1AB2C3De4. The stream session runs in this stream group.
     */
    identifier: string;
    body?: StreamgroupsStreamurlsRequest;
  };

  export class CreateStreamUrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"gameliftstreamsConflictException", GameliftstreamsConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStreamUrlError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetStreamUrlRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example
     * ID: sg-1AB2C3De4. This is the stream group that owns the stream URL.
     */
    identifier: string;
    /**
     * The unique identifier of the stream URL. Specify a stream URL ID or Amazon Resource Name
     * (ARN). Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamurl/sg-1AB2C3De4/su-1AB2C3De4. Example
     * ID: su-1AB2C3De4.
     */
    streamUrlIdentifier: string;
  };

  export class GetStreamUrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStreamUrlError> = [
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

  export type ListStreamUrlsRequest = {
    /**
     * Filters the list to stream URLs with the specified status. ACTIVE: The stream URL is valid
     * and can start stream sessions. EXPIRED: The stream URL has passed its expiration time and can
     * no longer start stream sessions. REVOKED: The stream URL was revoked and can no longer start
     * stream sessions. LIMIT_REACHED: The stream URL has been used the maximum number of times and
     * can no longer start stream sessions.
     */
    status?: StatusListStreamUrls;
    /**
     * Filters the list to stream URLs that belong to the specified stream group. This value is an
     * Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example
     * ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID:
     * sg-1AB2C3De4.
     */
    streamGroupIdentifier?: string;
    /**
     * The token that marks the start of the next set of results. Use this token when you retrieve
     * results as sequential pages. To get the first page of results, omit a token value. To get the
     * remaining pages, provide the token returned with the previous result set.
     */
    nextToken?: string;
    /**
     * The maximum number of results to return per page. Valid values are 1-100. The default is 25.
     */
    maxResults?: number;
  };

  export class ListStreamUrlsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStreamUrlsError> = [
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
}
