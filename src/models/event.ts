import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventCodeSchema, type EventCode } from "./event-code.js";

export type Event = {
  /** A unique identifier for a fleet event. */
  eventId?: string;
  /** A unique identifier for an event resource, such as a fleet ID. */
  resourceId?: string;
  /**
   * The type of event being logged. Fleet state transition events: FLEET_CREATED -- A fleet
   * resource was successfully created with a status of NEW. Event messaging includes the fleet ID.
   * FLEET_STATE_DOWNLOADING -- Fleet status changed from NEW to DOWNLOADING. Amazon GameLift
   * Servers is downloading the compressed build and running install scripts. FLEET_STATE_VALIDATING
   * -- Fleet status changed from DOWNLOADING to VALIDATING. Amazon GameLift Servers has
   * successfully installed build and is now validating the build files. FLEET_STATE_BUILDING --
   * Fleet status changed from VALIDATING to BUILDING. Amazon
   */
  eventCode?: EventCode;
  /** Additional information related to the event. */
  message?: string;
  /**
   * Time stamp indicating when this event occurred. Format is a number expressed in Unix time as
   * milliseconds (for example "1469498468.057").
   */
  eventTime?: Date;
  /**
   * Location of stored logs with additional detail that is related to the event. This is useful for
   * debugging issues. The URL is valid for 15 minutes. You can also access fleet creation logs
   * through the Amazon GameLift Servers console.
   */
  preSignedLogUrl?: string;
  /** The number of times that this event occurred. */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    eventId: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    eventCode: s.optional(s.lazy(() => eventCodeSchema)),
    message: s.optional(s.string()),
    eventTime: s.optional(s.dateTime()),
    preSignedLogUrl: s.optional(s.string()),
    count: s.optional(s.int()),
    _keysMap: {
      eventId: "EventId",
      resourceId: "ResourceId",
      eventCode: "EventCode",
      message: "Message",
      eventTime: "EventTime",
      preSignedLogUrl: "PreSignedLogUrl",
      count: "Count",
    },
  },
  { additionalProperties: s.json() },
);
