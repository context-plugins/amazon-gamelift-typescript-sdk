import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameSessionPlacementSchema, type GameSessionPlacement } from "./game-session-placement.js";

export type DescribeGameSessionPlacementOutput = {
  gameSessionPlacement?: GameSessionPlacement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGameSessionPlacementOutputSchema: Schema<DescribeGameSessionPlacementOutput> =
  s.object<DescribeGameSessionPlacementOutput>(
    {
      gameSessionPlacement: s.optional(s.lazy(() => gameSessionPlacementSchema)),
      _keysMap: {
        gameSessionPlacement: "GameSessionPlacement",
      },
    },
    { additionalProperties: s.json() },
  );
