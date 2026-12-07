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
  createStreamGroupOutputSchema,
  type CreateStreamGroupOutput,
} from "../models/create-stream-group-output.js";
import {
  gameliftstreamsConflictExceptionSchema,
  type GameliftstreamsConflictException,
} from "../models/gameliftstreams-conflict-exception.js";
import { getStreamGroupOutputSchema, type GetStreamGroupOutput } from "../models/get-stream-group-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listStreamGroupsOutputSchema,
  type ListStreamGroupsOutput,
} from "../models/list-stream-groups-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  streamgroupsRequestUpdateStreamGroupSchema,
  type StreamgroupsRequestUpdateStreamGroup,
} from "../models/streamgroups-request-update-stream-group.js";
import { streamgroupsRequestSchema, type StreamgroupsRequest } from "../models/streamgroups-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateStreamGroupOutputSchema,
  type UpdateStreamGroupOutput,
} from "../models/update-stream-group-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Streamgroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Stream Group
   *
   * @remarks
   * Stream groups manage how Amazon GameLift Streams allocates resources and handles concurrent
   * streams, allowing you to effectively manage capacity and costs. Within a stream group, you
   * specify an application to stream, streaming locations and their capacity, and the stream class
   * you want to use when streaming applications to your end-users. A stream class defines the
   * hardware configuration of the compute resources that Amazon GameLift Streams will use when
   * streaming, such as the CPU, GPU, and memory. Stream capacity represents the number of
   * concurrent streams that can be active at a time. You set stream capacity per location, per
   * stream group. The following capacity settings are available: Always-on capacity: This setting,
   * if non-zero, indicates minimum streaming capacity which is allocated to you and is never
   * released back to the service. You pay for this base level of capacity at all times, whether
   * used or idle. Maximum capacity: This indicates the maximum capacity that the service can
   * allocate for you. Newly created streams may take a few minutes to start. Capacity is released
   * back to the service when idle. You pay for capacity that is allocated to you until it is
   * released. Target
   *
   * @returns Success
   *
   * @throws {@link Streamgroups.CreateStreamGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createStreamGroup(
    request: Streamgroups.CreateStreamGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateStreamGroupOutput, Streamgroups.CreateStreamGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/streamgroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamgroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createStreamGroupOutputSchema },
        errorFactory: Streamgroups.CreateStreamGroupError,
      },
      options,
    );
  }

  /**
   * Delete Stream Group
   *
   * @remarks
   * Permanently deletes all compute resources and information related to a stream group. To delete
   * a stream group, specify the unique stream group identifier. During the deletion process, the
   * stream group's status is DELETING. This operation stops streams in progress and prevents new
   * streams from starting. As a best practice, before deleting the stream group, call
   * ListStreamSessions to check for streams in progress and take action to stop them. When you
   * delete a stream group, any application associations referring to that stream group are
   * automatically removed.
   *
   * @returns Success
   *
   * @throws {@link Streamgroups.DeleteStreamGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteStreamGroup(
    request: Streamgroups.DeleteStreamGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Streamgroups.DeleteStreamGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Streamgroups.DeleteStreamGroupError,
      },
      options,
    );
  }

  /**
   * Get Stream Group
   *
   * @remarks
   * Retrieves properties for a Amazon GameLift Streams stream group resource. Specify the ID of the
   * stream group that you want to retrieve. If the operation is successful, it returns properties
   * for the requested stream group.
   *
   * @returns Success
   *
   * @throws {@link Streamgroups.GetStreamGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStreamGroup(
    request: Streamgroups.GetStreamGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GetStreamGroupOutput, Streamgroups.GetStreamGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getStreamGroupOutputSchema },
        errorFactory: Streamgroups.GetStreamGroupError,
      },
      options,
    );
  }

  /**
   * List Stream Groups
   *
   * @remarks
   * Retrieves a list of all Amazon GameLift Streams stream groups that are associated with the
   * Amazon Web Services account in use. This operation returns stream groups in all statuses, in no
   * particular order. You can paginate the results as needed.
   *
   * @returns Success
   *
   * @throws {@link Streamgroups.ListStreamGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listStreamGroups(
    request: Streamgroups.ListStreamGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListStreamGroupsOutput, Streamgroups.ListStreamGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/streamgroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listStreamGroupsOutputSchema },
        errorFactory: Streamgroups.ListStreamGroupsError,
      },
      options,
    );
  }

  /**
   * Update Stream Group
   *
   * @remarks
   * Updates the configuration settings for an Amazon GameLift Streams stream group resource. To
   * update a stream group, it must be in ACTIVE status. You can change the description, the set of
   * locations, and the requested capacity of a stream group per location. If you want to change the
   * stream class, create a new stream group. Stream capacity represents the number of concurrent
   * streams that can be active at a time. You set stream capacity per location, per stream group.
   * The following capacity settings are available: Always-on capacity: This setting, if non-zero,
   * indicates minimum streaming capacity which is allocated to you and is never released back to
   * the service. You pay for this base level of capacity at all times, whether used or idle.
   * Maximum capacity: This indicates the maximum capacity that the service can allocate for you.
   * Newly created streams may take a few minutes to start. Capacity is released back to the service
   * when idle. You pay for capacity that is allocated to you until it is released. Target-idle
   * capacity: This indicates idle capacity which the service pre-allocates and holds for you in
   * anticipation of future activity. This helps to insulate your users from capacity-a
   *
   * @returns Success
   *
   * @throws {@link Streamgroups.UpdateStreamGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateStreamGroup(
    request: Streamgroups.UpdateStreamGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateStreamGroupOutput, Streamgroups.UpdateStreamGroupError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/streamgroups/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => streamgroupsRequestUpdateStreamGroupSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateStreamGroupOutputSchema },
        errorFactory: Streamgroups.UpdateStreamGroupError,
      },
      options,
    );
  }
}

export namespace Streamgroups {
  export type CreateStreamGroupRequest = {
    body?: StreamgroupsRequest;
  };

  export class CreateStreamGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"gameliftstreamsConflictException", GameliftstreamsConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStreamGroupError> = [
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

  export type DeleteStreamGroupRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example
     * ID: sg-1AB2C3De4.
     */
    identifier: string;
  };

  export class DeleteStreamGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"gameliftstreamsConflictException", GameliftstreamsConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStreamGroupError> = [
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

  export type GetStreamGroupRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example
     * ID: sg-1AB2C3De4.
     */
    identifier: string;
  };

  export class GetStreamGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStreamGroupError> = [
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

  export type ListStreamGroupsRequest = {
    /**
     * A token that marks the start of the next set of results. Use this token when you retrieve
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

  export class ListStreamGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStreamGroupsError> = [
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

  export type UpdateStreamGroupRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the stream group resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4. Example
     * ID: sg-1AB2C3De4.
     */
    identifier: string;
    body?: StreamgroupsRequestUpdateStreamGroup;
  };

  export class UpdateStreamGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"gameliftstreamsConflictException", GameliftstreamsConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStreamGroupError> = [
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
}
