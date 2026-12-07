import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the application resource. Possible statuses include the following:
 * INITIALIZED: Amazon GameLift Streams has received the request and is initiating the work flow to
 * create an application. PROCESSING: The create application work flow is in process. Amazon
 * GameLift Streams is copying the content and caching for future deployment in a stream group.
 * READY: The application is ready to deploy in a stream group. ERROR: An error occurred when
 * setting up the application. See StatusReason for more information. DELETING: Amazon GameLift
 * Streams is in the process of deleting the appli
 */
export const StatusVariantLtvzng = {
  Initialized: "INITIALIZED",
  Processing: "PROCESSING",
  Ready: "READY",
  Deleting: "DELETING",
  Error: "ERROR",
} as const;
export type StatusVariantLtvzng =
  | (typeof StatusVariantLtvzng)[keyof typeof StatusVariantLtvzng]
  | (string & {});

export const statusVariantLtvzngSchema: EnumSchema<StatusVariantLtvzng> =
  s.enumOf<StatusVariantLtvzng>(StatusVariantLtvzng);
