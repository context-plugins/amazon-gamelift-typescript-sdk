import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchmakingConfigurationSchema,
  type MatchmakingConfiguration,
} from "./matchmaking-configuration.js";

export type DescribeMatchmakingConfigurationsOutput = {
  /** A collection of requested matchmaking configurations. */
  configurations?: MatchmakingConfiguration[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMatchmakingConfigurationsOutputSchema: Schema<DescribeMatchmakingConfigurationsOutput> =
  s.object<DescribeMatchmakingConfigurationsOutput>(
    {
      configurations: s.optional(s.array(s.lazy(() => matchmakingConfigurationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        configurations: "Configurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
