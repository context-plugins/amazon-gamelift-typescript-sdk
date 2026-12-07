import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anywhereConfigurationSchema, type AnywhereConfiguration } from "./anywhere-configuration.js";
import {
  newGameSessionProtectionPolicyUpdateFleetAttributesInputSchema,
  type NewGameSessionProtectionPolicyUpdateFleetAttributesInput,
} from "./new-game-session-protection-policy-update-fleet-attributes-input.js";
import {
  resourceCreationLimitPolicySchema,
  type ResourceCreationLimitPolicy,
} from "./resource-creation-limit-policy.js";

export type UpdateFleetAttributesInput = {
  /**
   * A unique identifier for the fleet to update attribute metadata for. You can use either the
   * fleet ID or ARN value.
   */
  fleetId: string;
  /** A descriptive label that is associated with a fleet. Fleet names do not need to be unique. */
  name?: string;
  /** A human-readable description of a fleet. */
  description?: string;
  /**
   * The game session protection policy to apply to all new game sessions created in this fleet.
   * Game sessions that already exist are not affected. You can set protection for individual game
   * sessions using UpdateGameSession . NoProtection -- The game session can be terminated during a
   * scale-down event. FullProtection -- If the game session is in an ACTIVE status, it cannot be
   * terminated during a scale-down event.
   */
  newGameSessionProtectionPolicy?: NewGameSessionProtectionPolicyUpdateFleetAttributesInput;
  resourceCreationLimitPolicy?: ResourceCreationLimitPolicy;
  /**
   * The name of a metric group to add this fleet to. Use a metric group in Amazon CloudWatch to
   * aggregate the metrics from multiple fleets. Provide an existing metric group name, or create a
   * new metric group by providing a new name. A fleet can only be in one metric group at a time.
   */
  metricGroups?: string[];
  anywhereConfiguration?: AnywhereConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFleetAttributesInputSchema: Schema<UpdateFleetAttributesInput> =
  s.object<UpdateFleetAttributesInput>(
    {
      fleetId: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      newGameSessionProtectionPolicy: s.optional(
        s.lazy(() => newGameSessionProtectionPolicyUpdateFleetAttributesInputSchema),
      ),
      resourceCreationLimitPolicy: s.optional(s.lazy(() => resourceCreationLimitPolicySchema)),
      metricGroups: s.optional(s.array(s.string())),
      anywhereConfiguration: s.optional(s.lazy(() => anywhereConfigurationSchema)),
      _keysMap: {
        fleetId: "FleetId",
        name: "Name",
        description: "Description",
        newGameSessionProtectionPolicy: "NewGameSessionProtectionPolicy",
        resourceCreationLimitPolicy: "ResourceCreationLimitPolicy",
        metricGroups: "MetricGroups",
        anywhereConfiguration: "AnywhereConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
