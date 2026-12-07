import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operating system and other drivers. For Proton, this also includes the Proton compatibility
 * layer.
 */
export const TypeAmazonGameLiftApplicationsApi = {
  Proton: "PROTON",
  Windows: "WINDOWS",
  Ubuntu: "UBUNTU",
} as const;
export type TypeAmazonGameLiftApplicationsApi =
  | (typeof TypeAmazonGameLiftApplicationsApi)[keyof typeof TypeAmazonGameLiftApplicationsApi]
  | (string & {});

export const typeAmazonGameLiftApplicationsApiSchema: EnumSchema<TypeAmazonGameLiftApplicationsApi> =
  s.enumOf<TypeAmazonGameLiftApplicationsApi>(TypeAmazonGameLiftApplicationsApi);
