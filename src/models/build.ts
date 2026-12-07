import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatingSystemSchema, type OperatingSystem } from "./operating-system.js";
import { statusSchema, type Status } from "./status.js";

export type Build = {
  /** A unique identifier for the build. */
  buildId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers build resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::build/build-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912. In a GameLift build ARN,
   * the resource ID matches the BuildId value.
   */
  buildArn?: string;
  /**
   * A descriptive label that is associated with a build. Build names do not need to be unique. It
   * can be set using CreateBuild or UpdateBuild.
   */
  name?: string;
  /**
   * Version information that is associated with a build or script. Version strings do not need to
   * be unique.
   */
  version?: string;
  /**
   * Current status of the build. Possible build statuses include the following: INITIALIZED -- A
   * new build has been defined, but no files have been uploaded. You cannot create fleets for
   * builds that are in this status. When a build is successfully created, the build status is set
   * to this value. READY -- The game build has been successfully uploaded. You can now create new
   * fleets for this build. FAILED -- The game build upload failed. You cannot create new fleets for
   * this build.
   */
  status?: Status;
  /**
   * File size of the uploaded game build, expressed in bytes. When the build status is INITIALIZED
   * or when using a custom Amazon S3 storage location, this value is 0.
   */
  sizeOnDisk?: number;
  /**
   * Operating system that the game server binaries are built to run on. This value determines the
   * type of fleet resources that you can use for this build. Amazon Linux 2 (AL2) will reach end of
   * support on 6/30/2026. See more details in the Amazon Linux 2 FAQs. For game servers that are
   * hosted on AL2 and use server SDK version 4.x for Amazon GameLift Servers, first update the game
   * server build to server SDK 5.x, and then deploy to AL2023 instances. See Migrate to server SDK
   * version 5.
   */
  operatingSystem?: OperatingSystem;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /** The Amazon GameLift Servers Server SDK version used to develop your game server. */
  serverSdkVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buildSchema: Schema<Build> = s.object<Build>(
  {
    buildId: s.optional(s.string()),
    buildArn: s.optional(s.string()),
    name: s.optional(s.string()),
    version: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    sizeOnDisk: s.optional(s.int()),
    operatingSystem: s.optional(s.lazy(() => operatingSystemSchema)),
    creationTime: s.optional(s.dateTime()),
    serverSdkVersion: s.optional(s.string()),
    _keysMap: {
      buildId: "BuildId",
      buildArn: "BuildArn",
      name: "Name",
      version: "Version",
      status: "Status",
      sizeOnDisk: "SizeOnDisk",
      operatingSystem: "OperatingSystem",
      creationTime: "CreationTime",
      serverSdkVersion: "ServerSdkVersion",
    },
  },
  { additionalProperties: s.json() },
);
