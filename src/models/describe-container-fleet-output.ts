import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerFleetSchema, type ContainerFleet } from "./container-fleet.js";

export type DescribeContainerFleetOutput = {
  containerFleet?: ContainerFleet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContainerFleetOutputSchema: Schema<DescribeContainerFleetOutput> =
  s.object<DescribeContainerFleetOutput>(
    {
      containerFleet: s.optional(s.lazy(() => containerFleetSchema)),
      _keysMap: {
        containerFleet: "ContainerFleet",
      },
    },
    { additionalProperties: s.json() },
  );
