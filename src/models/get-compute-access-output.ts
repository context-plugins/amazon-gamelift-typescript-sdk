import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsCredentialsSchema, type AwsCredentials } from "./aws-credentials.js";
import { containerIdentifierSchema, type ContainerIdentifier } from "./container-identifier.js";

export type GetComputeAccessOutput = {
  /** The ID of the fleet that holds the compute resource to be accessed. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /**
   * The identifier of the compute resource to be accessed. This value might be either a compute
   * name or an instance ID.
   */
  computeName?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to an Amazon GameLift Servers compute resource
   * and uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::compute/compute-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  computeArn?: string;
  credentials?: AwsCredentials;
  /** The instance ID where the compute resource is running. */
  target?: string;
  /**
   * For a managed container fleet, a list of containers on the compute. Use the container runtime
   * ID with Docker commands to connect to a specific container.
   */
  containerIdentifiers?: ContainerIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComputeAccessOutputSchema: Schema<GetComputeAccessOutput> = s.object<GetComputeAccessOutput>(
  {
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    computeName: s.optional(s.string()),
    computeArn: s.optional(s.string()),
    credentials: s.optional(s.lazy(() => awsCredentialsSchema)),
    target: s.optional(s.string()),
    containerIdentifiers: s.optional(s.array(s.lazy(() => containerIdentifierSchema))),
    _keysMap: {
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      computeName: "ComputeName",
      computeArn: "ComputeArn",
      credentials: "Credentials",
      target: "Target",
      containerIdentifiers: "ContainerIdentifiers",
    },
  },
  { additionalProperties: s.json() },
);
