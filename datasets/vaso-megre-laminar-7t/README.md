This dataset pairs layer-level functional MRI with very fine anatomical scans of the same five people. It was made to
follow how blood volume (measured with VASO) and blood oxygenation (BOLD) change over time, both across the depth of the
visual cortex and in the vessels on its surface.

## Composition

Three women and two men aged 22 to 35 took part, none with a known neurological condition. Each came for five sessions
of 90 minutes, four for function and one for the multi-echo anatomy. Everyone has between 21 and 25 functional runs, 116
in total. Every run is stored as one blood volume file and one BOLD file.

## Acquisition

Scans were made on a Siemens Magnetom Terra 7 T at the Max Planck Institute in Leipzig with an 8-channel transmit and
32-channel receive coil. The functional sequence, slice-selective slab-inversion VASO, has 0.9 mm isotropic voxels and
16 slices over the calcarine sulcus. The multi-echo gradient echo scans have 0.35 mm isotropic voxels, six echoes and
repeats with a rotated phase encoding direction. MP2RAGE anatomy was scanned at 0.7 mm isotropic.

Participants saw checkerboards flickering at 8 Hz for 1, 2, 4, 12 or 24 seconds with varying start times, while they
pressed a button for a task at the fixation point.

## Known limitations

Only a slab over the visual cortex was scanned functionally. Surface vessels are thinner than the 0.9 mm functional
voxels, so vessel signals mix with their surroundings. The layer and vessel segmentations used in the paper are not in
the release. Five people is a small group.
