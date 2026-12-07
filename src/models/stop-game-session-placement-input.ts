import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopGameSessionPlacementInput = {
  /** A unique identifier for a game session placement to stop. */
  placementId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopGameSessionPlacementInputSchema: Schema<StopGameSessionPlacementInput> =
  s.object<StopGameSessionPlacementInput>(
    {
      placementId: s.string(),
      _keysMap: {
        placementId: "PlacementId",
      },
    },
    { additionalProperties: s.json() },
  );
