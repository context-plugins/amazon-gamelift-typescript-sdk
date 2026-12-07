import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MatchmakingRuleSet = {
  /** A unique identifier for the matchmaking rule set */
  ruleSetName?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers matchmaking rule
   * set resource and uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::matchmakingruleset/. In a GameLift rule set ARN, the resource ID matches the
   * RuleSetName value.
   */
  ruleSetArn?: string;
  /**
   * A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in
   * JSON, but most elements support a description field.
   */
  ruleSetBody: string;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchmakingRuleSetSchema: Schema<MatchmakingRuleSet> = s.object<MatchmakingRuleSet>(
  {
    ruleSetName: s.optional(s.string()),
    ruleSetArn: s.optional(s.string()),
    ruleSetBody: s.string(),
    creationTime: s.optional(s.dateTime()),
    _keysMap: {
      ruleSetName: "RuleSetName",
      ruleSetArn: "RuleSetArn",
      ruleSetBody: "RuleSetBody",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
