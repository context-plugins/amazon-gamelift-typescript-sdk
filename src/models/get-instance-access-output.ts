import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceAccessSchema, type InstanceAccess } from "./instance-access.js";

export type GetInstanceAccessOutput = {
  instanceAccess?: InstanceAccess;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceAccessOutputSchema: Schema<GetInstanceAccessOutput> =
  s.object<GetInstanceAccessOutput>(
    {
      instanceAccess: s.optional(s.lazy(() => instanceAccessSchema)),
      _keysMap: {
        instanceAccess: "InstanceAccess",
      },
    },
    { additionalProperties: s.json() },
  );
