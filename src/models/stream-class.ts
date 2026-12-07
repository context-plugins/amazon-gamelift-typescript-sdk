import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The target stream quality for the stream group. A stream class can be one of the following:
 * gen6n_pro_win2022 (NVIDIA, pro) Supports applications with extremely high 3D scene complexity
 * which require maximum resources. Runs applications on Microsoft Windows Server 2022 Base and
 * supports DirectX 12. Compatible with Unreal Engine versions up through 5.6, 32 and 64-bit
 * applications, and anti-cheat technology. Powered by NVIDIA L4 Tensor Core GPUs. Reference
 * resolution: 1080p Reference frame rate: 60 fps Workload specifications: 16 vCPUs, 64 GB RAM, 24
 * GB VRAM Tenancy: Supports 1 concurrent stream
 */
export const StreamClass = {
  Gen4NHigh: "gen4n_high",
  Gen4NUltra: "gen4n_ultra",
  Gen4NWin2022: "gen4n_win2022",
  Gen5NHigh: "gen5n_high",
  Gen5NUltra: "gen5n_ultra",
  Gen5NWin2022: "gen5n_win2022",
  Gen6NSmall: "gen6n_small",
  Gen6NMedium: "gen6n_medium",
  Gen6NHigh: "gen6n_high",
  Gen6NUltra: "gen6n_ultra",
  Gen6NUltraWin2022: "gen6n_ultra_win2022",
  Gen6NPro: "gen6n_pro",
  Gen6NProWin2022: "gen6n_pro_win2022",
  Gen6NSmallWin2022: "gen6n_small_win2022",
  Gen6NMediumWin2022: "gen6n_medium_win2022",
  Gen6EPro: "gen6e_pro",
  Gen6EProWin2022: "gen6e_pro_win2022",
} as const;
export type StreamClass = (typeof StreamClass)[keyof typeof StreamClass] | (string & {});

export const streamClassSchema: EnumSchema<StreamClass> = s.enumOf<StreamClass>(StreamClass);
