import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateLocationInput = {
  /** A descriptive name for the custom location. */
  locationName: string;
  /**
   * A list of labels to assign to the new resource. Tags are developer-defined key-value pairs.
   * Tagging Amazon Web Services resources is useful for resource management, access management, and
   * cost allocation. For more information, see Tagging Amazon Web Services Resources in the Amazon
   * Web Services General Reference.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLocationInputSchema: Schema<CreateLocationInput> = s.object<CreateLocationInput>(
  {
    locationName: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      locationName: "LocationName",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
