This dataset holds 7 T functional MRI of five people whose left and right eyes were stimulated in turn. It was made to
find out whether MRI can tell apart the layers of the lateral geniculate nucleus, the small thalamic relay between the
eyes and the visual cortex. Each layer gets its input from one eye, so eye-specific signals reveal the layers.

## Composition

Five people came for two sessions each. The paper describes ten healthy volunteers, six of them women, with a mean age
of 28.6 years, and the release covers half of them. It has no participant table, so age and sex of the five are unknown.
There are 72 functional runs, between 12 and 18 per person, and T1-weighted scans from both sessions. Three people also
have a proton density weighted scan.

## Acquisition

All scans come from a Siemens 7 T at the Beijing MRI Center for Brain Research with a 32-channel receive coil. Session 1
used 2D echo planar imaging at 1.2 mm isotropic. Session 2 used 3D steady-state free precession at 1.0 mm isotropic, a
method with less distortion that covers only a thin slab. T1-weighted anatomy has 0.7 mm isotropic voxels.

A checkerboard flickered at 7.5 Hz in front of the left or the right eye in blocks of 16 seconds. Volunteers did a task
at the center of the screen and used a bite bar to keep the head still. Event files mark which eye was stimulated.

## Known limitations

The paper reports four people with the 3D steady-state sequence, while the release has session 2 files for all five. The
README describes only the eye experiment and does not mention data from the paper's second experiment on the
magnocellular and parvocellular layers. No outlines of the nucleus are included.
