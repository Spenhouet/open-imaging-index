import type { DatasetFile } from './schema';

export type VoxelSize = NonNullable<DatasetFile['voxel_sizes']>[number];

/** The size a filter compares: as acquired where a source states it, else the voxel grid of the shared files. */
export const voxelEdges = (v: Pick<VoxelSize, 'acquired' | 'file'>): number[] => v.acquired ?? v.file ?? [];

/** The longest edge, so thick slices do not pass as high resolution. */
export const longestEdge = (v: Pick<VoxelSize, 'acquired' | 'file'>): number => Math.max(...voxelEdges(v));

/** "0.8 mm isotropic", "0.5 × 0.5 × 3 mm", with µm when every edge is below 0.1 mm. */
export function formatVoxel(edges: number[]): string {
  const micro = Math.max(...edges) < 0.1;
  const n = edges.map((e) => String(Number((micro ? e * 1000 : e).toPrecision(4))));
  const unit = micro ? 'µm' : 'mm';
  return n.every((x) => x === n[0]) ? `${n[0]} ${unit} isotropic` : `${n.join(' × ')} ${unit}`;
}

/**
 * Whether the dataset has images whose longest voxel edge lies in the range (mm, ends included). With contrasts
 * given, every one of them must have such images.
 */
export function hasVoxelSize(
  sizes: Pick<VoxelSize, 'contrast' | 'acquired' | 'file'>[] | undefined,
  [lo, hi]: [number, number],
  contrasts: string[] = []
): boolean {
  const eps = 1e-6;
  const hits = (sizes ?? []).filter((v) => longestEdge(v) >= lo - eps && longestEdge(v) <= hi + eps);
  return contrasts.length ? contrasts.every((c) => hits.some((v) => v.contrast === c)) : hits.length > 0;
}
