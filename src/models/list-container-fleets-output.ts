import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerFleetSchema, type ContainerFleet } from "./container-fleet.js";

export type ListContainerFleetsOutput = {
  /** A collection of container fleet objects for all fleets that match the request criteria. */
  containerFleets?: ContainerFleet[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContainerFleetsOutputSchema: Schema<ListContainerFleetsOutput> =
  s.object<ListContainerFleetsOutput>(
    {
      containerFleets: s.optional(s.array(s.lazy(() => containerFleetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        containerFleets: "ContainerFleets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
