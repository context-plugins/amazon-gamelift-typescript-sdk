import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonGameLiftContainerGroupDefinitionApiSchema,
  type XAmzTargetAmazonGameLiftContainerGroupDefinitionApi,
} from "../models/xamz-target-amazon-game-lift-container-group-definition-api.js";
import {
  xAmzTargetDeleteContainerGroupDefinitionSchema,
  type XAmzTargetDeleteContainerGroupDefinition,
} from "../models/xamz-target-delete-container-group-definition.js";
import {
  xAmzTargetDescribeContainerGroupDefinitionSchema,
  type XAmzTargetDescribeContainerGroupDefinition,
} from "../models/xamz-target-describe-container-group-definition.js";
import {
  xAmzTargetListContainerGroupDefinitionsSchema,
  type XAmzTargetListContainerGroupDefinitions,
} from "../models/xamz-target-list-container-group-definitions.js";
import {
  xAmzTargetUpdateContainerGroupDefinitionSchema,
  type XAmzTargetUpdateContainerGroupDefinition,
} from "../models/xamz-target-update-container-group-definition.js";
import type { Servers } from "../servers.js";

export class ContainerGroupDefinitionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Container Group Definition
   *
   * @remarks
   * This API works with the following fleet types: Container Creates a ContainerGroupDefinition
   * that describes a set of containers for hosting your game server with Amazon GameLift Servers
   * managed containers hosting. An Amazon GameLift Servers container group is similar to a
   * container task or pod. Use container group definitions when you create a container fleet with
   * CreateContainerFleet. A container group definition determines how Amazon GameLift Servers
   * deploys your containers to each instance in a container fleet. You can maintain multiple
   * versions of a container group definition. There are two types of container groups: A game
   * server container group has the containers that run your game server application and supporting
   * software. A game server container group can have these container types: Game server container.
   * This container runs your game server. You can define one game server container in a game server
   * container group. Support container. This container runs software in parallel with your game
   * server. You can define up to 8 support containers in a game server group. When building a game
   * server container group definition, you can choose to bundle your game server executable and
   *
   * @returns Success
   *
   * @throws {@link ContainerGroupDefinitionApi.CreateContainerGroupDefinitionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContainerGroupDefinition(
    request: ContainerGroupDefinitionApi.CreateContainerGroupDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerGroupDefinitionApi.CreateContainerGroupDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateContainerGroupDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonGameLiftContainerGroupDefinitionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerGroupDefinitionApi.CreateContainerGroupDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Container Group Definition
   *
   * @remarks
   * This API works with the following fleet types: Container Request options: Deletes a container
   * group definition. Delete an entire container group definition, including all versions. Specify
   * the container group definition name, or use an ARN value without the version number. Delete a
   * particular version. Specify the container group definition name and a version number, or use an
   * ARN value that includes the version number. Keep the newest versions and delete all older
   * versions. Specify the container group definition name and the number of versions to retain. For
   * example, set VersionCountToRetain to 5 to delete all but the five most recent versions. Result
   * If successful, Amazon GameLift Servers removes the container group definition versions that you
   * request deletion for. This request will fail for any requested versions if the following is
   * true: If the version is being used in an active fleet If the version is being deployed to a
   * fleet in a deployment that's currently in progress. If the version is designated as a rollback
   * definition in a fleet deployment that's currently in progress. Learn more Manage a container
   * group definition
   *
   * @returns Success
   *
   * @throws {@link ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContainerGroupDefinition(
    request: ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteContainerGroupDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteContainerGroupDefinitionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerGroupDefinitionApi.DeleteContainerGroupDefinitionError,
      },
      options,
    );
  }

  /**
   * Describe Container Group Definition
   *
   * @remarks
   * This API works with the following fleet types: Container Retrieves the properties of a
   * container group definition, including all container definitions in the group. Request options:
   * Retrieve the latest version of a container group definition. Specify the container group
   * definition name only, or use an ARN value without a version number. Retrieve a particular
   * version. Specify the container group definition name and a version number, or use an ARN value
   * that includes the version number. Results: If successful, this operation returns the complete
   * properties of a container group definition version. Learn more Manage a container group
   * definition
   *
   * @returns Success
   *
   * @throws {@link ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContainerGroupDefinition(
    request: ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeContainerGroupDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeContainerGroupDefinitionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerGroupDefinitionApi.DescribeContainerGroupDefinitionError,
      },
      options,
    );
  }

  /**
   * List Container Group Definitions
   *
   * @remarks
   * This API works with the following fleet types: Container Retrieves container group definitions
   * for the Amazon Web Services account and Amazon Web Services Region. Use the pagination
   * parameters to retrieve results in a set of sequential pages. This operation returns only the
   * latest version of each definition. To retrieve all versions of a container group definition,
   * use ListContainerGroupDefinitionVersions. Request options: Retrieve the most recent versions of
   * all container group definitions. Retrieve the most recent versions of all container group
   * definitions, filtered by type. Specify the container group type to filter on. Results: If
   * successful, this operation returns the complete properties of a set of container group
   * definition versions that match the request. This operation returns the list of container group
   * definitions in no particular order.
   *
   * @returns Success
   *
   * @throws {@link ContainerGroupDefinitionApi.ListContainerGroupDefinitionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContainerGroupDefinitions(
    request: ContainerGroupDefinitionApi.ListContainerGroupDefinitionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerGroupDefinitionApi.ListContainerGroupDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListContainerGroupDefinitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListContainerGroupDefinitionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerGroupDefinitionApi.ListContainerGroupDefinitionsError,
      },
      options,
    );
  }

  /**
   * Update Container Group Definition
   *
   * @remarks
   * This API works with the following fleet types: Container Updates properties in an existing
   * container group definition. This operation doesn't replace the definition. Instead, it creates
   * a new version of the definition and saves it separately. You can access all versions that you
   * choose to retain. The only property you can't update is the container group type. Request
   * options: Update based on the latest version of the container group definition. Specify the
   * container group definition name only, or use an ARN value without a version number. Provide
   * updated values for the properties that you want to change only. All other values remain the
   * same as the latest version. Update based on a specific version of the container group
   * definition. Specify the container group definition name and a source version number, or use an
   * ARN value with a version number. Provide updated values for the properties that you want to
   * change only. All other values remain the same as the source version. Change a game server
   * container definition. Provide a complete set of container definitions, including the updated
   * definition. Add or change a support container definition. Provide a complete set of container
   * defin
   *
   * @returns Success
   *
   * @throws {@link ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContainerGroupDefinition(
    request: ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateContainerGroupDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateContainerGroupDefinitionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerGroupDefinitionApi.UpdateContainerGroupDefinitionError,
      },
      options,
    );
  }
}

export namespace ContainerGroupDefinitionApi {
  export type CreateContainerGroupDefinitionRequest = {
    xAmzTarget: XAmzTargetAmazonGameLiftContainerGroupDefinitionApi;
  };

  export class CreateContainerGroupDefinitionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateContainerGroupDefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteContainerGroupDefinitionRequest = {
    xAmzTarget: XAmzTargetDeleteContainerGroupDefinition;
  };

  export class DeleteContainerGroupDefinitionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContainerGroupDefinitionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeContainerGroupDefinitionRequest = {
    xAmzTarget: XAmzTargetDescribeContainerGroupDefinition;
  };

  export class DescribeContainerGroupDefinitionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContainerGroupDefinitionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListContainerGroupDefinitionsRequest = {
    xAmzTarget: XAmzTargetListContainerGroupDefinitions;
  };

  export class ListContainerGroupDefinitionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListContainerGroupDefinitionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateContainerGroupDefinitionRequest = {
    xAmzTarget: XAmzTargetUpdateContainerGroupDefinition;
  };

  export class UpdateContainerGroupDefinitionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContainerGroupDefinitionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
