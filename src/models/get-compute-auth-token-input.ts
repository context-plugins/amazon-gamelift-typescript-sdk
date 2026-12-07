import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetComputeAuthTokenInput = {
  /** A unique identifier for the fleet that the compute is registered to. */
  fleetId: string;
  /**
   * The name of the compute resource you are requesting the authentication token for. For an
   * Anywhere fleet compute, use the registered compute name. For an EC2 fleet instance, use the
   * instance ID.
   */
  computeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComputeAuthTokenInputSchema: Schema<GetComputeAuthTokenInput> =
  s.object<GetComputeAuthTokenInput>(
    {
      fleetId: s.string(),
      computeName: s.string(),
      _keysMap: {
        fleetId: "FleetId",
        computeName: "ComputeName",
      },
    },
    { additionalProperties: s.json() },
  );
