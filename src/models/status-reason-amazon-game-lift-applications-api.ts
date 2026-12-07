import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A short description of the status reason when the application is in ERROR status. */
export const StatusReasonAmazonGameLiftApplicationsApi = {
  InternalError: "internalError",
  AccessDenied: "accessDenied",
  SourceModified: "sourceModified",
} as const;
export type StatusReasonAmazonGameLiftApplicationsApi =
  | (typeof StatusReasonAmazonGameLiftApplicationsApi)[keyof typeof StatusReasonAmazonGameLiftApplicationsApi]
  | (string & {});

export const statusReasonAmazonGameLiftApplicationsApiSchema: EnumSchema<StatusReasonAmazonGameLiftApplicationsApi> =
  s.enumOf<StatusReasonAmazonGameLiftApplicationsApi>(StatusReasonAmazonGameLiftApplicationsApi);
