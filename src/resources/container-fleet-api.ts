import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonGameLiftContainerFleetApiSchema,
  type XAmzTargetAmazonGameLiftContainerFleetApi,
} from "../models/xamz-target-amazon-game-lift-container-fleet-api.js";
import {
  xAmzTargetDeleteContainerFleetSchema,
  type XAmzTargetDeleteContainerFleet,
} from "../models/xamz-target-delete-container-fleet.js";
import {
  xAmzTargetDescribeContainerFleetSchema,
  type XAmzTargetDescribeContainerFleet,
} from "../models/xamz-target-describe-container-fleet.js";
import {
  xAmzTargetListContainerFleetsSchema,
  type XAmzTargetListContainerFleets,
} from "../models/xamz-target-list-container-fleets.js";
import {
  xAmzTargetUpdateContainerFleetSchema,
  type XAmzTargetUpdateContainerFleet,
} from "../models/xamz-target-update-container-fleet.js";
import type { Servers } from "../servers.js";

export class ContainerFleetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Container Fleet
   *
   * @remarks
   * This API works with the following fleet types: Container Creates a managed fleet of Amazon
   * Elastic Compute Cloud (Amazon EC2) instances to host your containerized game servers. Use this
   * operation to define how to deploy a container architecture onto each fleet instance and
   * configure fleet settings. You can create a container fleet in any Amazon Web Services Regions
   * that Amazon GameLift Servers supports for multi-location fleets. A container fleet can be
   * deployed to a single location or multiple locations. Container fleets are deployed with Amazon
   * Linux 2023 as the instance operating system. Define the fleet's container architecture using
   * container group definitions. Each fleet can have one of the following container group types:
   * The game server container group runs your game server build and dependent software. Amazon
   * GameLift Servers deploys one or more replicas of this container group to each fleet instance.
   * The number of replicas depends on the computing capabilities of the fleet instance in use. An
   * optional per-instance container group might be used to run other software that only needs to
   * run once per instance, such as background services, logging, or test processes. One per-i
   *
   * @returns Success
   *
   * @throws {@link ContainerFleetApi.CreateContainerFleetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContainerFleet(
    request: ContainerFleetApi.CreateContainerFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerFleetApi.CreateContainerFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateContainerFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonGameLiftContainerFleetApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerFleetApi.CreateContainerFleetError,
      },
      options,
    );
  }

  /**
   * Delete Container Fleet
   *
   * @remarks
   * This API works with the following fleet types: Container Deletes all resources and information
   * related to a container fleet and shuts down currently running fleet instances, including those
   * in remote locations. The container fleet must be in ACTIVE status to be deleted. To delete a
   * fleet, specify the fleet ID to be terminated. During the deletion process, the fleet status is
   * changed to DELETING. Learn more Setting up Amazon GameLift Servers Fleets
   *
   * @returns Success
   *
   * @throws {@link ContainerFleetApi.DeleteContainerFleetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContainerFleet(
    request: ContainerFleetApi.DeleteContainerFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerFleetApi.DeleteContainerFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteContainerFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteContainerFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerFleetApi.DeleteContainerFleetError,
      },
      options,
    );
  }

  /**
   * Describe Container Fleet
   *
   * @remarks
   * This API works with the following fleet types: Container Retrieves the properties for a
   * container fleet. When requesting attributes for multiple fleets, use the pagination parameters
   * to retrieve results as a set of sequential pages. Request options Get container fleet
   * properties for a single fleet. Provide either the fleet ID or ARN value. Results If successful,
   * a ContainerFleet object is returned. This object includes the fleet properties, including
   * information about the most recent deployment. Some API operations limit the number of fleet IDs
   * that are allowed in one request. If a request exceeds this limit, the request fails and the
   * error message contains the maximum allowed number.
   *
   * @returns Success
   *
   * @throws {@link ContainerFleetApi.DescribeContainerFleetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContainerFleet(
    request: ContainerFleetApi.DescribeContainerFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerFleetApi.DescribeContainerFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeContainerFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeContainerFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerFleetApi.DescribeContainerFleetError,
      },
      options,
    );
  }

  /**
   * List Container Fleets
   *
   * @remarks
   * This API works with the following fleet types: Container Retrieves a collection of container
   * fleet resources in an Amazon Web Services Region. For fleets that have multiple locations, this
   * operation retrieves fleets based on their home Region only. Request options Get a list of all
   * fleets. Call this operation without specifying a container group definition. Get a list of
   * fleets filtered by container group definition. Provide the container group definition name or
   * ARN value. To get a list of all Amazon GameLift Servers Realtime fleets with a specific
   * configuration script, provide the script ID. Use the pagination parameters to retrieve results
   * as a set of sequential pages. If successful, this operation returns a collection of container
   * fleets that match the request parameters. A NextToken value is also returned if there are more
   * result pages to retrieve. Fleet IDs are returned in no particular order.
   *
   * @returns Success
   *
   * @throws {@link ContainerFleetApi.ListContainerFleetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContainerFleets(
    request: ContainerFleetApi.ListContainerFleetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerFleetApi.ListContainerFleetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListContainerFleets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListContainerFleetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerFleetApi.ListContainerFleetsError,
      },
      options,
    );
  }

  /**
   * Update Container Fleet
   *
   * @remarks
   * This API works with the following fleet types: Container Updates the properties of a managed
   * container fleet. Depending on the properties being updated, this operation might initiate a
   * fleet deployment. You can track deployments for a fleet using
   * https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetDeployment.html. A
   * managed fleet's runtime environment, which depends on the fleet's Amazon Machine Image (AMI)
   * version, can't be updated. You must create a new fleet. As a best practice, we recommend
   * replacing your managed fleets every 30 days to maintain a secure and up-to-date runtime
   * environment for your hosted game servers. For guidance, see Security best practices for Amazon
   * GameLift Servers. Request options As with CreateContainerFleet, many fleet properties use
   * common defaults or are calculated based on the fleet's container group definitions. Update
   * fleet properties that result in a fleet deployment. Include only those properties that you want
   * to change. Specify deployment configuration settings. Update fleet properties that don't result
   * in a fleet deployment. Include only those properties that you want to change. Changes to the
   * following properties initiate
   *
   * @returns Success
   *
   * @throws {@link ContainerFleetApi.UpdateContainerFleetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGameliftError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContainerFleet(
    request: ContainerFleetApi.UpdateContainerFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerFleetApi.UpdateContainerFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateContainerFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateContainerFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerFleetApi.UpdateContainerFleetError,
      },
      options,
    );
  }
}

export namespace ContainerFleetApi {
  export type CreateContainerFleetRequest = {
    xAmzTarget: XAmzTargetAmazonGameLiftContainerFleetApi;
  };

  export class CreateContainerFleetError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateContainerFleetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteContainerFleetRequest = {
    xAmzTarget: XAmzTargetDeleteContainerFleet;
  };

  export class DeleteContainerFleetError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContainerFleetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeContainerFleetRequest = {
    xAmzTarget: XAmzTargetDescribeContainerFleet;
  };

  export class DescribeContainerFleetError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContainerFleetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListContainerFleetsRequest = {
    xAmzTarget: XAmzTargetListContainerFleets;
  };

  export class ListContainerFleetsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListContainerFleetsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateContainerFleetRequest = {
    xAmzTarget: XAmzTargetUpdateContainerFleet;
  };

  export class UpdateContainerFleetError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContainerFleetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
