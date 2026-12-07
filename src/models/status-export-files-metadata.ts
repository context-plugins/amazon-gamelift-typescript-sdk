import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The result of the ExportStreamSessionFiles operation. */
export const StatusExportFilesMetadata = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Pending: "PENDING",
} as const;
export type StatusExportFilesMetadata =
  | (typeof StatusExportFilesMetadata)[keyof typeof StatusExportFilesMetadata]
  | (string & {});

export const statusExportFilesMetadataSchema: EnumSchema<StatusExportFilesMetadata> =
  s.enumOf<StatusExportFilesMetadata>(StatusExportFilesMetadata);
