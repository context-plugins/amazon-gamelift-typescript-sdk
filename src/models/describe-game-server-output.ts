import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameServerSchema, type GameServer } from "./game-server.js";

export type DescribeGameServerOutput = {
  gameServer?: GameServer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGameServerOutputSchema: Schema<DescribeGameServerOutput> =
  s.object<DescribeGameServerOutput>(
    {
      gameServer: s.optional(s.lazy(() => gameServerSchema)),
      _keysMap: {
        gameServer: "GameServer",
      },
    },
    { additionalProperties: s.json() },
  );
