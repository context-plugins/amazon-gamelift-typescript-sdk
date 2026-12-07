import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateApplicationsOutput = {
  /**
   * A stream group that is associated to the applications. This value is an Amazon Resource Name
   * (ARN) that uniquely identifies the stream group resource. Example ARN:
   * arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4.
   */
  arn?: string;
  /**
   * A set of applications that are associated to the stream group. This value is a set of Amazon
   * Resource Names (ARNs) that uniquely identify application resources. Example ARN:
   * arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6.
   */
  applicationArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateApplicationsOutputSchema: Schema<AssociateApplicationsOutput> =
  s.object<AssociateApplicationsOutput>(
    {
      arn: s.optional(s.string()),
      applicationArns: s.optional(s.array(s.string())),
      _keysMap: {
        arn: "Arn",
        applicationArns: "ApplicationArns",
      },
    },
    { additionalProperties: s.json() },
  );
