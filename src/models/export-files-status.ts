import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExportFilesStatus = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Pending: "PENDING",
} as const;
export type ExportFilesStatus = (typeof ExportFilesStatus)[keyof typeof ExportFilesStatus] | (string & {});

export const exportFilesStatusSchema: EnumSchema<ExportFilesStatus> =
  s.enumOf<ExportFilesStatus>(ExportFilesStatus);
