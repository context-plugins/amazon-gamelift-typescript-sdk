import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GameSessionQueueDestination = {
  /**
   * The Amazon Resource Name (ARN) that is assigned to fleet or fleet alias. ARNs, which include a
   * fleet ID or alias ID and a Region name, provide a unique identifier across all Regions.
   */
  destinationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameSessionQueueDestinationSchema: Schema<GameSessionQueueDestination> =
  s.object<GameSessionQueueDestination>(
    {
      destinationArn: s.optional(s.string()),
      _keysMap: {
        destinationArn: "DestinationArn",
      },
    },
    { additionalProperties: s.json() },
  );
