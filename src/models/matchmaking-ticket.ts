import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gameSessionConnectionInfoSchema,
  type GameSessionConnectionInfo,
} from "./game-session-connection-info.js";
import { playerSchema, type Player } from "./player.js";
import { statusMatchmakingTicketSchema, type StatusMatchmakingTicket } from "./status-matchmaking-ticket.js";

export type MatchmakingTicket = {
  /** A unique identifier for a matchmaking ticket. */
  ticketId?: string;
  /**
   * Name of the matchmaking configuration that is used with this ticket. Matchmaking configurations
   * determine how players are grouped into a match and how a new game session is created for the
   * match.
   */
  configurationName?: string;
  /**
   * The Amazon Resource Name (ARN) associated with the GameLift matchmaking configuration resource
   * that is used with this ticket.
   */
  configurationArn?: string;
  /**
   * Current status of the matchmaking request. QUEUED -- The matchmaking request has been received
   * and is currently waiting to be processed. SEARCHING -- The matchmaking request is currently
   * being processed. REQUIRES_ACCEPTANCE -- A match has been proposed and the players must accept
   * the match. This status is used only with requests that use a matchmaking configuration with a
   * player acceptance requirement. PLACING -- The FlexMatch engine has matched players and is in
   * the process of placing a new game session for the match. COMPLETED -- Players have been matched
   * and a game session is ready to host
   */
  status?: StatusMatchmakingTicket;
  /**
   * Code to explain the current status. For example, a status reason may indicate when a ticket has
   * returned to SEARCHING status after a proposed match fails to receive player acceptances.
   */
  statusReason?: string;
  /** Additional information about the current status. */
  statusMessage?: string;
  /**
   * Time stamp indicating when this matchmaking request was received. Format is a number expressed
   * in Unix time as milliseconds (for example "1469498468.057").
   */
  startTime?: Date;
  /**
   * Time stamp indicating when the matchmaking request stopped being processed due to successful
   * completion, timeout, or cancellation. Format is a number expressed in Unix time as milliseconds
   * (for example "1469498468.057").
   */
  endTime?: Date;
  /**
   * A set of Player objects, each representing a player to find matches for. Players are identified
   * by a unique player ID and may include latency data for use during matchmaking. If the ticket is
   * in status COMPLETED, the Player objects include the team the players were assigned to in the
   * resulting match.
   */
  players?: Player[];
  gameSessionConnectionInfo?: GameSessionConnectionInfo;
  /**
   * Average amount of time (in seconds) that players are currently waiting for a match. If there is
   * not enough recent data, this property may be empty.
   */
  estimatedWaitTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchmakingTicketSchema: Schema<MatchmakingTicket> = s.object<MatchmakingTicket>(
  {
    ticketId: s.optional(s.string()),
    configurationName: s.optional(s.string()),
    configurationArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusMatchmakingTicketSchema)),
    statusReason: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    players: s.optional(s.array(s.lazy(() => playerSchema))),
    gameSessionConnectionInfo: s.optional(s.lazy(() => gameSessionConnectionInfoSchema)),
    estimatedWaitTime: s.optional(s.int()),
    _keysMap: {
      ticketId: "TicketId",
      configurationName: "ConfigurationName",
      configurationArn: "ConfigurationArn",
      status: "Status",
      statusReason: "StatusReason",
      statusMessage: "StatusMessage",
      startTime: "StartTime",
      endTime: "EndTime",
      players: "Players",
      gameSessionConnectionInfo: "GameSessionConnectionInfo",
      estimatedWaitTime: "EstimatedWaitTime",
    },
  },
  { additionalProperties: s.json() },
);
