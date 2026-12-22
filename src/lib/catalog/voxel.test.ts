import { describe, expect, it } from 'vitest';
import { emptyFilters, fromQuery, toQuery } from './filter';
import { formatVoxel, hasVoxelSize } from './voxel';

type E = [number, number, number];
const t1 = { contrast: 'T1w', acquired: [0.8, 0.8, 0.8] as E, file: [0.4, 0.4, 0.4] as E };
const flair = { contrast: 'FLAIR', file: [0.5, 0.5, 3] as E };

describe('voxel sizes', () => {
  it('prefers the acquired size over an interpolated file', () => {
    expect(hasVoxelSize([t1], [0, 0.5])).toBe(false);
    expect(hasVoxelSize([t1], [0, 0.8])).toBe(true);
  });
  it('compares the longest edge', () => {
    expect(hasVoxelSize([flair], [0, 1])).toBe(false);
    expect(hasVoxelSize([flair], [0, 3])).toBe(true);
  });
  it('needs a match for every selected contrast', () => {
    expect(hasVoxelSize([t1, flair], [0, 1], ['T1w'])).toBe(true);
    expect(hasVoxelSize([t1, flair], [0, 1], ['T1w', 'FLAIR'])).toBe(false);
  });
  it('leaves out datasets without a size', () => expect(hasVoxelSize(undefined, [0, Infinity])).toBe(false));
  it('formats mm and µm', () => {
    expect(formatVoxel([0.8, 0.8, 0.8])).toBe('0.8 mm isotropic');
    expect(formatVoxel([0.5, 0.5, 3])).toBe('0.5 × 0.5 × 3 mm');
    expect(formatVoxel([0.02, 0.02, 0.02])).toBe('20 µm isotropic');
  });
  it('survives the URL, open end included', () => {
    for (const voxel of [
      [0, 0.7],
      [0.5, 1],
      [2, Infinity]
    ] as [number, number][])
      expect(fromQuery(toQuery({ ...emptyFilters(), voxel })).voxel).toEqual(voxel);
    expect(fromQuery('?voxel=abc').voxel).toBeNull();
  });
});
