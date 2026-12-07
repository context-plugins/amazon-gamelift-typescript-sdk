import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerFleetSchema, type ContainerFleet } from "./container-fleet.js";

export type UpdateContainerFleetOutput = {
  containerFleet?: ContainerFleet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContainerFleetOutputSchema: Schema<UpdateContainerFleetOutput> =
  s.object<UpdateContainerFleetOutput>(
    {
      containerFleet: s.optional(s.lazy(() => containerFleetSchema)),
      _keysMap: {
        containerFleet: "ContainerFleet",
      },
    },
    { additionalProperties: s.json() },
  );
