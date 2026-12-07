import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRequestUploadCredentials = {
  GameLiftRequestUploadCredentials: "GameLift.RequestUploadCredentials",
} as const;
export type XAmzTargetRequestUploadCredentials =
  | (typeof XAmzTargetRequestUploadCredentials)[keyof typeof XAmzTargetRequestUploadCredentials]
  | (string & {});

export const xAmzTargetRequestUploadCredentialsSchema: EnumSchema<XAmzTargetRequestUploadCredentials> =
  s.enumOf<XAmzTargetRequestUploadCredentials>(XAmzTargetRequestUploadCredentials);
