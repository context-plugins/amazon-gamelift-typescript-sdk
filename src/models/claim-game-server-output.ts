import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameServerSchema, type GameServer } from "./game-server.js";

export type ClaimGameServerOutput = {
  gameServer?: GameServer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const claimGameServerOutputSchema: Schema<ClaimGameServerOutput> = s.object<ClaimGameServerOutput>(
  {
    gameServer: s.optional(s.lazy(() => gameServerSchema)),
    _keysMap: {
      gameServer: "GameServer",
    },
  },
  { additionalProperties: s.json() },
);
