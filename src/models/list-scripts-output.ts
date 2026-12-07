import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scriptSchema, type Script } from "./script.js";

export type ListScriptsOutput = {
  /** A set of properties describing the requested script. */
  scripts?: Script[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listScriptsOutputSchema: Schema<ListScriptsOutput> = s.object<ListScriptsOutput>(
  {
    scripts: s.optional(s.array(s.lazy(() => scriptSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      scripts: "Scripts",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
