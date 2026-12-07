import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logDeliveryDestinationSchema, type LogDeliveryDestination } from "./log-delivery-destination.js";

export type GameSessionQueueLogConfiguration = {
  /**
   * The destinations that receive game session placement insight logs for the queue. You can
   * specify up to 3 destinations. Each destination must have a unique ARN.
   */
  deliveryDestinations: LogDeliveryDestination[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameSessionQueueLogConfigurationSchema: Schema<GameSessionQueueLogConfiguration> =
  s.object<GameSessionQueueLogConfiguration>(
    {
      deliveryDestinations: s.array(s.lazy(() => logDeliveryDestinationSchema)),
      _keysMap: {
        deliveryDestinations: "DeliveryDestinations",
      },
    },
    { additionalProperties: s.json() },
  );
