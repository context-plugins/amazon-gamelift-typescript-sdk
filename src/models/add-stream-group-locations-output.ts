import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gameliftstreamsLocationStateSchema,
  type GameliftstreamsLocationState,
} from "./gameliftstreams-location-state.js";

export type AddStreamGroupLocationsOutput = {
  /**
   * This value is an Amazon Resource Name (ARN) or ID that uniquely identifies the stream group
   * resource. Example ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4.
   * Example ID: sg-1AB2C3De4.
   */
  identifier: string;
  /**
   * This value is set of locations, including their name, current status, and capacities. A
   * location can be in one of the following states: ACTIVATING: Amazon GameLift Streams is
   * preparing the location. You cannot stream from, scale the capacity of, or remove this location
   * yet. ACTIVE: The location is provisioned with initial capacity. You can now stream from, scale
   * the capacity of, or remove this location. ERROR: Amazon GameLift Streams failed to set up this
   * location. The StatusReason field describes the error. You can remove this location and try to
   * add it again. REMOVING: Amazon GameLift Stream
   */
  locations: GameliftstreamsLocationState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addStreamGroupLocationsOutputSchema: Schema<AddStreamGroupLocationsOutput> =
  s.object<AddStreamGroupLocationsOutput>(
    {
      identifier: s.string(),
      locations: s.array(s.lazy(() => gameliftstreamsLocationStateSchema)),
      _keysMap: {
        identifier: "Identifier",
        locations: "Locations",
      },
    },
    { additionalProperties: s.json() },
  );
