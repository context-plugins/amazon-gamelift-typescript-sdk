import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateTypeSchema, type CertificateType } from "./certificate-type.js";

export type CertificateConfiguration = {
  /**
   * Indicates whether a TLS/SSL certificate is generated for a fleet. Valid values include:
   * GENERATED - Generate a TLS/SSL certificate for this fleet. DISABLED - (default) Do not generate
   * a TLS/SSL certificate for this fleet.
   */
  certificateType: CertificateType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateConfigurationSchema: Schema<CertificateConfiguration> =
  s.object<CertificateConfiguration>(
    {
      certificateType: certificateTypeSchema,
      _keysMap: {
        certificateType: "CertificateType",
      },
    },
    { additionalProperties: s.json() },
  );
