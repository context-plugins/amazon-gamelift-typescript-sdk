import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operatingSystemCreateBuildInputSchema,
  type OperatingSystemCreateBuildInput,
} from "./operating-system-create-build-input.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateBuildInput = {
  /**
   * A descriptive label that is associated with a build. Build names do not need to be unique. You
   * can change this value later.
   */
  name?: string;
  /**
   * Version information that is associated with a build or script. Version strings do not need to
   * be unique. You can change this value later.
   */
  version?: string;
  storageLocation?: S3Location;
  /**
   * The operating system that your game server binaries run on. This value determines the type of
   * fleet resources that you use for this build. If your game build contains multiple executables,
   * they all must run on the same operating system. You must specify a valid operating system in
   * this request. There is no default value. You can't change a build's operating system later.
   * Amazon Linux 2 (AL2) will reach end of support on 6/30/2026. See more details in the Amazon
   * Linux 2 FAQs. For game servers that are hosted on AL2 and use server SDK version 4.x for Amazon
   * GameLift Servers, first update the gam
   */
  operatingSystem?: OperatingSystemCreateBuildInput;
  /**
   * A list of labels to assign to the new build resource. Tags are developer defined key-value
   * pairs. Tagging Amazon Web Services resources is useful for resource management, access
   * management and cost allocation. For more information, see Tagging Amazon Web Services Resources
   * in the Amazon Web Services General Reference. Once the resource is created, you can use
   * TagResource, UntagResource, and ListTagsForResource to add, remove, and view tags. The maximum
   * tag limit may be lower than stated. See the Amazon Web Services General Reference for actual
   * tagging limits.
   */
  tags?: Tag[];
  /**
   * A server SDK version you used when integrating your game server build with Amazon GameLift
   * Servers. For more information see Integrate games with custom game servers. By default Amazon
   * GameLift Servers sets this value to 4.0.2.
   */
  serverSdkVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBuildInputSchema: Schema<CreateBuildInput> = s.object<CreateBuildInput>(
  {
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    storageLocation: s.optional(s.lazy(() => s3LocationSchema)),
    operatingSystem: s.optional(s.lazy(() => operatingSystemCreateBuildInputSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    serverSdkVersion: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      version: "Version",
      storageLocation: "StorageLocation",
      operatingSystem: "OperatingSystem",
      tags: "Tags",
      serverSdkVersion: "ServerSdkVersion",
    },
  },
  { additionalProperties: s.json() },
);
