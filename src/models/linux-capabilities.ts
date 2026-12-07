import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeSchema, type Include } from "./include.js";

export type LinuxCapabilities = {
  /**
   * The list of Linux capabilities to add to the container's default configuration. Specify each
   * capability as a string from the set of supported capability names (for example,
   * NET_BIND_SERVICE or SYS_PTRACE).
   */
  include?: Include[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linuxCapabilitiesSchema: Schema<LinuxCapabilities> = s.object<LinuxCapabilities>(
  {
    include: s.optional(s.array(s.lazy(() => includeSchema))),
    _keysMap: {
      include: "Include",
    },
  },
  { additionalProperties: s.json() },
);
