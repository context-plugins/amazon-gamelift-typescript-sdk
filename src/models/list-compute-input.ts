import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computeStatusListComputeInputSchema,
  type ComputeStatusListComputeInput,
} from "./compute-status-list-compute-input.js";

export type ListComputeInput = {
  /** A unique identifier for the fleet to retrieve compute resources for. */
  fleetId: string;
  /**
   * The name of a location to retrieve compute resources for. For an Amazon GameLift Servers
   * Anywhere fleet, use a custom location. For a managed fleet, provide a Amazon Web Services
   * Region or Local Zone code (for example: us-west-2 or us-west-2-lax-1).
   */
  location?: string;
  /**
   * For computes in a managed container fleet, the name of the deployed container group definition.
   */
  containerGroupDefinitionName?: string;
  /**
   * The status of computes in a managed container fleet, based on the success of the latest update
   * deployment. ACTIVE -- The compute is deployed with the correct container definitions. It is
   * ready to process game servers and host game sessions. IMPAIRED -- An update deployment to the
   * compute failed, and the compute is deployed with incorrect container definitions.
   */
  computeStatus?: ComputeStatusListComputeInput;
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages.
   */
  limit?: number;
  /**
   * A token that indicates the start of the next sequential page of results. Use the token that is
   * returned with a previous call to this operation. To start at the beginning of the result set,
   * do not specify a value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComputeInputSchema: Schema<ListComputeInput> = s.object<ListComputeInput>(
  {
    fleetId: s.string(),
    location: s.optional(s.string()),
    containerGroupDefinitionName: s.optional(s.string()),
    computeStatus: s.optional(s.lazy(() => computeStatusListComputeInputSchema)),
    limit: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      location: "Location",
      containerGroupDefinitionName: "ContainerGroupDefinitionName",
      computeStatus: "ComputeStatus",
      limit: "Limit",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
