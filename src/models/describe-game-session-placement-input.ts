import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGameSessionPlacementInput = {
  /** A unique identifier for a game session placement to retrieve. */
  placementId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGameSessionPlacementInputSchema: Schema<DescribeGameSessionPlacementInput> =
  s.object<DescribeGameSessionPlacementInput>(
    {
      placementId: s.string(),
      _keysMap: {
        placementId: "PlacementId",
      },
    },
    { additionalProperties: s.json() },
  );
