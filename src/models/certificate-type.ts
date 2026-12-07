import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether a TLS/SSL certificate is generated for a fleet. Valid values include: GENERATED
 * - Generate a TLS/SSL certificate for this fleet. DISABLED - (default) Do not generate a TLS/SSL
 * certificate for this fleet.
 */
export const CertificateType = {
  Disabled: "DISABLED",
  Generated: "GENERATED",
} as const;
export type CertificateType = (typeof CertificateType)[keyof typeof CertificateType] | (string & {});

export const certificateTypeSchema: EnumSchema<CertificateType> = s.enumOf<CertificateType>(CertificateType);
