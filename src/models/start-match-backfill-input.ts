import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playerSchema, type Player } from "./player.js";

export type StartMatchBackfillInput = {
  /**
   * A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon
   * GameLift Servers will generate one in the form of a UUID. Use this identifier to track the
   * match backfill ticket status and retrieve match results.
   */
  ticketId?: string;
  /**
   * Name of the matchmaker to use for this request. You can use either the configuration name or
   * ARN value. The ARN of the matchmaker that was used with the original game session is listed in
   * the GameSession object, MatchmakerData property.
   */
  configurationName: string;
  /**
   * An identifier for the game session that is unique across all regions. The value is always a
   * full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///. When using FlexMatch as a standalone matchmaking solution,
   * this parameter is not needed.
   */
  gameSessionArn?: string;
  /**
   * Match information on all players that are currently assigned to the game session. This
   * information is used by the matchmaker to find new players and add them to the existing game.
   * You can include up to 199 Players in a StartMatchBackfill request. PlayerID, PlayerAttributes,
   * Team -- This information is maintained in the GameSession object, MatchmakerData property, for
   * all players who are currently assigned to the game session. The matchmaker data is in JSON
   * syntax, formatted as a string. For more details, see Match Data. The backfill request must
   * specify the team membership for every player. Do
   */
  players: Player[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMatchBackfillInputSchema: Schema<StartMatchBackfillInput> =
  s.object<StartMatchBackfillInput>(
    {
      ticketId: s.optional(s.string()),
      configurationName: s.string(),
      gameSessionArn: s.optional(s.string()),
      players: s.array(s.lazy(() => playerSchema)),
      _keysMap: {
        ticketId: "TicketId",
        configurationName: "ConfigurationName",
        gameSessionArn: "GameSessionArn",
        players: "Players",
      },
    },
    { additionalProperties: s.json() },
  );
