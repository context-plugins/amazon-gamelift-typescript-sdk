import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GameServerContainerGroupCounts = {
  /** The number of container groups that are starting up but haven't yet registered. */
  pending?: number;
  /** The number of container groups that have active game sessions. */
  active?: number;
  /** The number of container groups that have no active game sessions. */
  idle?: number;
  /** The number of container groups that are in the process of shutting down. */
  terminating?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameServerContainerGroupCountsSchema: Schema<GameServerContainerGroupCounts> =
  s.object<GameServerContainerGroupCounts>(
    {
      pending: s.optional(s.int()),
      active: s.optional(s.int()),
      idle: s.optional(s.int()),
      terminating: s.optional(s.int()),
      _keysMap: {
        pending: "PENDING",
        active: "ACTIVE",
        idle: "IDLE",
        terminating: "TERMINATING",
      },
    },
    { additionalProperties: s.json() },
  );
