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
import { exportFilesStatusSchema, type ExportFilesStatus } from "../models/export-files-status.js";
import {
  gameliftstreamsConflictExceptionSchema,
  type GameliftstreamsConflictException,
} from "../models/gameliftstreams-conflict-exception.js";
import {
  getStreamSessionOutputSchema,
  type GetStreamSessionOutput,
} from "../models/get-stream-session-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listStreamSessionsByAccountOutputSchema,
  type ListStreamSessionsByAccountOutput,
} from "../models/list-stream-sessions-by-account-output.js";
import {
  listStreamSessionsOutputSchema,
  type ListStreamSessionsOutput,
} from "../models/list-stream-sessions-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startStreamSessionOutputSchema,
  type StartStreamSessionOutput,
} from "../models/start-stream-session-output.js";
import { statusActiveSchema, type StatusActive } from "../models/status-active.js";
import {
  streamgroupsStreamsessionsRequestSchema,
  type StreamgroupsStreamsessionsRequest,
} from "../models/streamgroups-streamsessions-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Streamsessions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Stream Session
   *
   * @remarks
   * Retrieves properties for a Amazon GameLift Streams stream session resource. Specify the Amazon
   * Resource Name (ARN) of the stream session that you want to retrieve and its stream group ARN.
   * If the operation is successful, it returns properties for the requested resource.
   *
   * @returns Success
   *
   * @throws {@link Streamsessions.GetStreamSessionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStreamSession(
    request: Streamsessions.GetStreamSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetStreamSessionOutput, Streamsessions.GetStreamSessionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/streamgroups/{Identifier}/streamsessions/{StreamSessionIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Identifier", value: request.identifier, schema: s.string() },
          { name: "StreamSessionIdentifier", value: request.streamSessionIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getStreamSessionOutputSchema },
        errorFactory: Streamsessions.GetStreamSessionError,
      },
      options,
    );
  }

  /**
   * List Stream Sessions
   *
   * @remarks
   * Retrieves a list of Amazon GameLift Streams stream sessions that a stream group is hosting. To
   * retrieve stream sessions, specify the stream group, and optionally filter by stream session
   * status. You can paginate the results as needed. This operation returns the requested stream
   * sessions in no particular order.
   *
   * @returns Success
   *
   * @throws {@link Streamsessions.ListStreamSessionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listStreamSessions(
    request: Streamsessions.ListStreamSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListStreamSessionsOutput, Streamsessions.ListStreamSessionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}/streamsessions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [
          { name: "Status", value: request.status, schema: s.optional(s.lazy(() => statusActiveSchema)) },
          {
            name: "ExportFilesStatus",
            value: request.exportFilesStatus,
            schema: s.optional(s.lazy(() => exportFilesStatusSchema)),
          },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listStreamSessionsOutputSchema },
        errorFactory: Streamsessions.ListStreamSessionsError,
      },
      options,
    );
  }

  /**
   * List Stream Sessions By Account
   *
   * @remarks
   * Retrieves a list of Amazon GameLift Streams stream sessions that this user account has access
   * to. In the returned list of stream sessions, the ExportFilesMetadata property only shows the
   * Status value. To get the OutpurUri and StatusReason values, use GetStreamSession. We don't
   * recommend using this operation to regularly check stream session statuses because it's costly.
   * Instead, to check status updates for a specific stream session, use GetStreamSession.
   *
   * @returns Success
   *
   * @throws {@link Streamsessions.ListStreamSessionsByAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listStreamSessionsByAccount(
    request: Streamsessions.ListStreamSessionsByAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListStreamSessionsByAccountOutput, Streamsessions.ListStreamSessionsByAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/streamsessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "Status", value: request.status, schema: s.optional(s.lazy(() => statusActiveSchema)) },
          {
            name: "ExportFilesStatus",
            value: request.exportFilesStatus,
            schema: s.optional(s.lazy(() => exportFilesStatusSchema)),
          },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listStreamSessionsByAccountOutputSchema },
        errorFactory: Streamsessions.ListStreamSessionsByAccountError,
      },
      options,
    );
  }

  /**
   * Start Stream Session
   *
   * @remarks
   * This action initiates a new stream session and outputs connection information that clients can
   * use to access the stream. A stream session refers to an instance of a stream that Amazon
   * GameLift Streams transmits from the server to the end-user. A stream session runs on a compute
   * resource that a stream group has allocated. The start stream session process works as follows:
   * Prerequisites: You must have a stream group in ACTIVE status You must have idle or on-demand
   * capacity in a stream group in the location you want to stream from You must have at least one
   * application associated to the stream group (use AssociateApplications if needed) Start stream
   * request: Your backend server calls StartStreamSession to initiate connection Amazon GameLift
   * Streams creates the stream session resource, assigns an Amazon Resource Name (ARN) value, and
   * begins searching for available stream capacity to run the stream Session transitions to
   * ACTIVATING status Placement completion: If Amazon GameLift Streams is successful in finding
   * capacity for the stream, the stream session status changes to ACTIVE status and
   * StartStreamSession returns stream connection information If Amazon GameLift Streams was not
   * succes
   *
   * @returns Success
   *
   * @throws {@link Streamsessions.StartStreamSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startStreamSession(
    request: Streamsessions.StartStreamSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<StartStreamSessionOutput, Streamsessions.StartStreamSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}/streamsessions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamgroupsStreamsessionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startStreamSessionOutputSchema },
        errorFactory: Streamsessions.StartStreamSessionError,
      },
      options,
    );
  }

  /**
   * Terminate Stream Session
   *
   * @remarks
   * Permanently terminates an active stream session. When called, the stream session status changes
   * to TERMINATING. You can terminate a stream session in any status except ACTIVATING. If the
   * stream session is in ACTIVATING status, an exception is thrown.
   *
   * @returns Success
   *
   * @throws {@link Streamsessions.TerminateStreamSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  terminateStreamSession(
    request: Streamsessions.TerminateStreamSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Streamsessions.TerminateStreamSessionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary(
          "/streamgroups/{Identifier}/streamsessions/{StreamSessionIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Identifier", value: request.identifier, schema: s.string() },
          { name: "StreamSessionIdentifier", value: request.streamSessionIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Streamsessions.TerminateStreamSessionError,
      },
      options,
    );
  }
}

export namespace Streamsessions {
  export type GetStreamSessionRequest = {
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

  export class GetStreamSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStreamSessionError> = [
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

  export type ListStreamSessionsRequest = {
    /**
     * The unique identifier of a Amazon GameLift Streams stream group to retrieve the stream
     * session for. You can use either the stream group ID or the Amazon Resource Name (ARN).
     */
    identifier: string;
    /**
     * Filter by the stream session status. You can specify one status in each request to retrieve
     * only sessions that are currently in that status.
     */
    status?: StatusActive;
    /**
     * Filter by the exported files status. You can specify one status in each request to retrieve
     * only sessions that currently have that exported files status. Exported files can be in one of
     * the following states: SUCCEEDED: The exported files are successfully stored in an S3 bucket.
     * FAILED: The session ended but Amazon GameLift Streams couldn't collect and upload the files
     * to S3. PENDING: Either the stream session is still in progress, or uploading the exported
     * files to the S3 bucket is in progress.
     */
    exportFilesStatus?: ExportFilesStatus;
    /**
     * The token that marks the start of the next set of results. Use this token when you retrieve
     * results as sequential pages. To get the first page of results, omit a token value. To get the
     * remaining pages, provide the token returned with the previous result set.
     */
    nextToken?: string;
    /**
     * The number of results to return. Use this parameter with NextToken to return results in
     * sequential pages. Default value is 25.
     */
    maxResults?: number;
  };

  export class ListStreamSessionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStreamSessionsError> = [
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

  export type ListStreamSessionsByAccountRequest = {
    /**
     * Filter by the stream session status. You can specify one status in each request to retrieve
     * only sessions that are currently in that status.
     */
    status?: StatusActive;
    /**
     * Filter by the exported files status. You can specify one status in each request to retrieve
     * only sessions that currently have that exported files status.
     */
    exportFilesStatus?: ExportFilesStatus;
    /**
     * The token that marks the start of the next set of results. Use this token when you retrieve
     * results as sequential pages. To get the first page of results, omit a token value. To get the
     * remaining pages, provide the token returned with the previous result set.
     */
    nextToken?: string;
    /**
     * The number of results to return. Use this parameter with NextToken to return results in
     * sequential pages. Default value is 25.
     */
    maxResults?: number;
  };

  export class ListStreamSessionsByAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStreamSessionsByAccountError> = [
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

  export type StartStreamSessionRequest = {
    /**
     * The stream group to run this stream session with. This value is an Amazon Resource Name (ARN)
     * or ID that uniquely identifies the stream group resource. Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID:
     * sg-1AB2C3De4.
     */
    identifier: string;
    body?: StreamgroupsStreamsessionsRequest;
  };

  export class StartStreamSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"gameliftstreamsConflictException", GameliftstreamsConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartStreamSessionError> = [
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

  export type TerminateStreamSessionRequest = {
    /**
     * Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource. Example
     * ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example ID:
     * sg-1AB2C3De4. The stream group that runs this stream session.
     */
    identifier: string;
    /**
     * Amazon Resource Name (ARN) or ID that uniquely identifies the stream session resource.
     * Example ARN:
     * arn:aws:gameliftstreams:us-west-2:111122223333:streamsession/sg-1AB2C3De4/ABC123def4567.
     * Example ID: ABC123def4567.
     */
    streamSessionIdentifier: string;
  };

  export class TerminateStreamSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TerminateStreamSessionError> = [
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
}
