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
  applicationsRequestUpdateApplicationSchema,
  type ApplicationsRequestUpdateApplication,
} from "../models/applications-request-update-application.js";
import { applicationsRequestSchema, type ApplicationsRequest } from "../models/applications-request.js";
import {
  createApplicationOutputSchema,
  type CreateApplicationOutput,
} from "../models/create-application-output.js";
import {
  gameliftstreamsConflictExceptionSchema,
  type GameliftstreamsConflictException,
} from "../models/gameliftstreams-conflict-exception.js";
import { getApplicationOutputSchema, type GetApplicationOutput } from "../models/get-application-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listApplicationsOutputSchema,
  type ListApplicationsOutput,
} from "../models/list-applications-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateApplicationOutputSchema,
  type UpdateApplicationOutput,
} from "../models/update-application-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Applications {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Application
   *
   * @remarks
   * Creates an application resource in Amazon GameLift Streams, which specifies the application
   * content you want to stream, such as a game build or other software, and configures the settings
   * to run it. Before you create an application, upload your application content files to an Amazon
   * Simple Storage Service (Amazon S3) bucket. For more information, see Getting Started in the
   * Amazon GameLift Streams Developer Guide. Make sure that your files in the Amazon S3 bucket are
   * the correct version you want to use. If you change the files at a later time, you will need to
   * create a new Amazon GameLift Streams application. Creating an application is the only time
   * Amazon GameLift Streams accesses your Amazon S3 bucket. After the application reaches READY
   * status, you can delete the original files from your Amazon S3 bucket without affecting the
   * application. If the request is successful, Amazon GameLift Streams begins to create an
   * application and sets the status to INITIALIZED. When an application reaches READY status, you
   * can use the application to set up stream groups and start streams. To track application status,
   * call GetApplication.
   *
   * @returns Success
   *
   * @throws {@link Applications.CreateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createApplication(
    request: Applications.CreateApplicationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateApplicationOutput, Applications.CreateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/applications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createApplicationOutputSchema },
        errorFactory: Applications.CreateApplicationError,
      },
      options,
    );
  }

  /**
   * Delete Application
   *
   * @remarks
   * Permanently deletes an Amazon GameLift Streams application resource. This also deletes the
   * application content files stored with Amazon GameLift Streams. However, this does not delete
   * the original files that you uploaded to your Amazon S3 bucket; you can delete these any time
   * after Amazon GameLift Streams creates an application, which is the only time Amazon GameLift
   * Streams accesses your Amazon S3 bucket. You can only delete an application that meets the
   * following conditions: The application is in READY or ERROR status. You cannot delete an
   * application that's in PROCESSING or INITIALIZED status. The application is not the default
   * application of any stream groups. You must first delete the stream group by using
   * DeleteStreamGroup. The application is not linked to any stream groups. You must first unlink
   * the stream group by using DisassociateApplications. An application is not streaming in any
   * ongoing stream session. You must wait until the client ends the stream session or call
   * TerminateStreamSession to end the stream. If any active stream groups exist for this
   * application, this request returns a ValidationException.
   *
   * @returns Success
   *
   * @throws {@link Applications.DeleteApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApplication(
    request: Applications.DeleteApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Applications.DeleteApplicationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/applications/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Applications.DeleteApplicationError,
      },
      options,
    );
  }

  /**
   * Get Application
   *
   * @remarks
   * Retrieves properties for an Amazon GameLift Streams application resource. Specify the ID of the
   * application that you want to retrieve. If the operation is successful, it returns properties
   * for the requested application.
   *
   * @returns Success
   *
   * @throws {@link Applications.GetApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApplication(
    request: Applications.GetApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetApplicationOutput, Applications.GetApplicationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/applications/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getApplicationOutputSchema },
        errorFactory: Applications.GetApplicationError,
      },
      options,
    );
  }

  /**
   * List Applications
   *
   * @remarks
   * Retrieves a list of all Amazon GameLift Streams applications that are associated with the
   * Amazon Web Services account in use. This operation returns applications in all statuses, in no
   * particular order. You can paginate the results as needed.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListApplicationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listApplications(
    request: Applications.ListApplicationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListApplicationsOutput, Applications.ListApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/applications"),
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
        success: { kind: "json", schema: listApplicationsOutputSchema },
        errorFactory: Applications.ListApplicationsError,
      },
      options,
    );
  }

  /**
   * Update Application
   *
   * @remarks
   * Updates the mutable configuration settings for a Amazon GameLift Streams application resource.
   * You can change the Description, ApplicationLogOutputUri, and ApplicationLogPaths. To update
   * application settings, specify the application ID and provide the new values. If the operation
   * is successful, it returns the complete updated set of settings for the application.
   *
   * @returns Success
   *
   * @throws {@link Applications.UpdateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateApplication(
    request: Applications.UpdateApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateApplicationOutput, Applications.UpdateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/applications/{Identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsRequestUpdateApplicationSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateApplicationOutputSchema },
        errorFactory: Applications.UpdateApplicationError,
      },
      options,
    );
  }
}

export namespace Applications {
  export type CreateApplicationRequest = {
    body?: ApplicationsRequest;
  };

  export class CreateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"gameliftstreamsConflictException", GameliftstreamsConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApplicationError> = [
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
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteApplicationRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the application resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example
     * ID: a-9ZY8X7Wv6.
     */
    identifier: string;
  };

  export class DeleteApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"gameliftstreamsConflictException", GameliftstreamsConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationError> = [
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

  export type GetApplicationRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the application resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example
     * ID: a-9ZY8X7Wv6.
     */
    identifier: string;
  };

  export class GetApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationError> = [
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

  export type ListApplicationsRequest = {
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

  export class ListApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationsError> = [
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

  export type UpdateApplicationRequest = {
    /**
     * An Amazon Resource Name (ARN) or ID that uniquely identifies the application resource.
     * Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example
     * ID: a-9ZY8X7Wv6.
     */
    identifier: string;
    body?: ApplicationsRequestUpdateApplication;
  };

  export class UpdateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApplicationError> = [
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
