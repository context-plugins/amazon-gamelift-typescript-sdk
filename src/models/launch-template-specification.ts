import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplateSpecification = {
  /** A unique identifier for an existing Amazon EC2 launch template. */
  launchTemplateId?: string;
  /** A readable identifier for an existing Amazon EC2 launch template. */
  launchTemplateName?: string;
  /**
   * The version of the Amazon EC2 launch template to use. If no version is specified, the default
   * version will be used. With Amazon EC2, you can specify a default version for a launch template.
   * If none is set, the default is the first version created.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateSpecificationSchema: Schema<LaunchTemplateSpecification> =
  s.object<LaunchTemplateSpecification>(
    {
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      version: s.optional(s.string()),
      _keysMap: {
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
