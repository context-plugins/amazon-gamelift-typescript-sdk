import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gamePropertySchema, type GameProperty } from "./game-property.js";

export type CreateGameSessionInput = {
  /**
   * A unique identifier for the fleet to create a game session in. You can use either the fleet ID
   * or ARN value. Each request must reference either a fleet ID or alias ID, but not both.
   */
  fleetId?: string;
  /**
   * A unique identifier for the alias associated with the fleet to create a game session in. You
   * can use either the alias ID or ARN value. Each request must reference either a fleet ID or
   * alias ID, but not both.
   */
  aliasId?: string;
  /** The maximum number of players that can be connected simultaneously to the game session. */
  maximumPlayerSessionCount: number;
  /**
   * A descriptive label that is associated with a game session. Session names do not need to be
   * unique.
   */
  name?: string;
  /**
   * A set of key-value pairs that can store custom data in a game session. For example: {"Key":
   * "difficulty", "Value": "novice"}. For an example, see Create a game session with custom
   * properties. Avoid using periods (".") in property keys if you plan to search for game sessions
   * by properties. Property keys containing periods cannot be searched and will be filtered out
   * from search results due to search index limitations. If you use SearchGameSessions API, there
   * is a limit of 500 game property keys across all game sessions and all fleets per region. If the
   * limit is exceeded, there will potentially b
   */
  gameProperties?: GameProperty[];
  /**
   * A unique identifier for a player or entity creating the game session. If you add a resource
   * creation limit policy to a fleet, the CreateGameSession operation requires a CreatorId. Amazon
   * GameLift Servers limits the number of game session creation requests with the same CreatorId in
   * a specified time period. If your fleet doesn't have a resource creation limit policy and you
   * provide a CreatorId in your CreateGameSession requests, Amazon GameLift Servers limits requests
   * to one request per CreatorId per second. To not limit CreateGameSession requests with the same
   * CreatorId, don't provide a Creato
   */
  creatorId?: string;
  /**
   * This parameter is deprecated. Use IdempotencyToken instead. Custom string that uniquely
   * identifies a request for a new game session. Maximum token length is 48 characters. If
   * provided, this string is included in the new game session's ID.
   */
  gameSessionId?: string;
  /**
   * Custom string that uniquely identifies the new game session request. This is useful for
   * ensuring that game session requests with the same idempotency token are processed only once.
   * Subsequent requests with the same string return the original GameSession object, with an
   * updated status. Maximum token length is 48 characters. If provided, this string is included in
   * the new game session's ID. The value is always a full ARN in the following format: For Home
   * Region game session - arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///. Idempotency token
   */
  idempotencyToken?: string;
  /**
   * A set of custom game session properties, formatted as a single string value. This data is
   * passed to a game server process with a request to start a new game session. For more
   * information, see Start a game session.
   */
  gameSessionData?: string;
  /**
   * A fleet's remote location to place the new game session in. If this parameter is not set, the
   * new game session is placed in the fleet's home Region. Specify a remote location with an Amazon
   * Web Services Region code such as us-west-2. When using an Anywhere fleet, this parameter is
   * required and must be set to the Anywhere fleet's custom location.
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGameSessionInputSchema: Schema<CreateGameSessionInput> = s.object<CreateGameSessionInput>(
  {
    fleetId: s.optional(s.string()),
    aliasId: s.optional(s.string()),
    maximumPlayerSessionCount: s.int(),
    name: s.optional(s.string()),
    gameProperties: s.optional(s.array(s.lazy(() => gamePropertySchema))),
    creatorId: s.optional(s.string()),
    gameSessionId: s.optional(s.string()),
    idempotencyToken: s.optional(s.string()),
    gameSessionData: s.optional(s.string()),
    location: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      aliasId: "AliasId",
      maximumPlayerSessionCount: "MaximumPlayerSessionCount",
      name: "Name",
      gameProperties: "GameProperties",
      creatorId: "CreatorId",
      gameSessionId: "GameSessionId",
      idempotencyToken: "IdempotencyToken",
      gameSessionData: "GameSessionData",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
