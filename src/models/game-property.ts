import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GameProperty = {
  /**
   * The game property identifier. Avoid using periods (".") in property keys if you plan to search
   * for game sessions by properties. Property keys containing periods cannot be searched and will
   * be filtered out from search results due to search index limitations. If you use
   * SearchGameSessions API, there is a limit of 500 game property keys across all game sessions and
   * all fleets per region. If the limit is exceeded, there will potentially be game session entries
   * missing from SearchGameSessions API results.
   */
  key: string;
  /** The game property value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gamePropertySchema: Schema<GameProperty> = s.object<GameProperty>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
