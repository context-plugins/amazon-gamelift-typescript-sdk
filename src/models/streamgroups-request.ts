import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gameliftstreamsLocationConfigurationSchema,
  type GameliftstreamsLocationConfiguration,
} from "./gameliftstreams-location-configuration.js";
import {
  streamClassStreamgroupsRequestSchema,
  type StreamClassStreamgroupsRequest,
} from "./stream-class-streamgroups-request.js";

export type StreamgroupsRequest = {
  /** A descriptive label for the stream group. */
  description: string;
  /**
   * The target stream quality for sessions that are hosted in this stream group. Set a stream class
   * that is appropriate to the type of content that you're streaming. Stream class determines the
   * type of computing resources Amazon GameLift Streams uses and impacts the cost of streaming. The
   * following options are available: A stream class can be one of the following: gen6n_pro_win2022
   * (NVIDIA, pro) Supports applications with extremely high 3D scene complexity which require
   * maximum resources. Runs applications on Microsoft Windows Server 2022 Base and supports DirectX
   * 12. Compatible with Unreal Engine
   */
  streamClass: StreamClassStreamgroupsRequest;
  /**
   * The unique identifier of the Amazon GameLift Streams application that you want to set as the
   * default application in a stream group. The application that you specify must be in READY
   * status. The default application is pre-cached on always-on compute resources, reducing stream
   * startup times. Other applications are automatically cached as needed. If you do not link an
   * application when you create a stream group, you will need to link one later, before you can
   * start streaming, using AssociateApplications. This value is an Amazon Resource Name (ARN) or ID
   * that uniquely identifies the application res
   */
  defaultApplicationIdentifier?: string;
  /** A set of one or more locations and the streaming capacity for each location. */
  locationConfigurations?: GameliftstreamsLocationConfiguration[];
  /**
   * A list of labels to assign to the new stream group resource. Tags are developer-defined
   * key-value pairs. Tagging Amazon Web Services resources is useful for resource management,
   * access management and cost allocation. See Tagging Amazon Web Services Resources in the Amazon
   * Web Services General Reference. You can use TagResource to add tags, UntagResource to remove
   * tags, and ListTagsForResource to view tags on existing resources.
   */
  tags?: Record<string, string>;
  /**
   * A unique identifier that represents a client request. The request is idempotent, which ensures
   * that an API request completes only once. When users send a request, Amazon GameLift Streams
   * automatically populates this field.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamgroupsRequestSchema: Schema<StreamgroupsRequest> = s.object<StreamgroupsRequest>(
  {
    description: s.string(),
    streamClass: streamClassStreamgroupsRequestSchema,
    defaultApplicationIdentifier: s.optional(s.string()),
    locationConfigurations: s.optional(s.array(s.lazy(() => gameliftstreamsLocationConfigurationSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      streamClass: "StreamClass",
      defaultApplicationIdentifier: "DefaultApplicationIdentifier",
      locationConfigurations: "LocationConfigurations",
      tags: "Tags",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
