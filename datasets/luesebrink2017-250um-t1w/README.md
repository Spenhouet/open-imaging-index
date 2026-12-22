One person was scanned again and again at 7 T to push whole-brain MRI in a living human down to 0.25 mm voxels. The
Magdeburg group shares every single scan, the average and the raw k-space data, so that others can build atlases and
test reconstruction, restoration and segmentation methods at this resolution.

## Composition

The participant is a 33-year-old man without known neurological disorders who had taken part in several hundred MR
experiments. Five sessions over three months gave eight T1-weighted volumes at 0.25 mm and one proton-density-weighted
volume. A ninth T1-weighted scan was lost when the scanner aborted. Two further sessions added one T1-weighted volume
each at 0.5 mm and 1 mm.

The image package holds the unprocessed volumes, motion tracking logs for the 0.25 mm scans, bias-corrected and
AC-PC-aligned versions, and the averages of all four registration rounds. The raw data is a separate package in
[ISMRMRD](https://github.com/ismrmrd/ismrmrd) format.

## Acquisition

All scans used a Siemens 7 T whole-body scanner with a 32-channel head coil. A camera followed a marker on a mouthpiece,
and the sequence corrected for head motion while scanning. One 0.25 mm MPRAGE took about 53 minutes. The eight volumes
were averaged with nonlinear registration in [ANTs](https://github.com/ANTsX/ANTs), because the shape of the brain
changes slightly between sessions.

## Annotations

[FreeSurfer](https://surfer.nmr.mgh.harvard.edu/) 5.3 output for the average, the 0.5 mm and the 1 mm volume is
included. It ran at 1 mm without manual correction, so the segmentations are not a manual reference.

## Known limitations

It is one brain, so it says nothing about variation between people. The deep brain and temporal lobes have signal voids
and very low signal, which averaging only partly repairs. Partial Fourier sampling lowers the true resolution to about
0.29 mm from left to right. Gradient distortion is not corrected. The 0.5 mm and 1 mm scans show streaks outside the
head and ringing from eye movement.

The same group later published a [larger dataset of this participant](https://doi.org/10.1038/s41597-021-00923-w) with
more contrasts and years. It has its own DOIs and includes a reprocessed 0.25 mm average, which the authors describe as
sharper than the one here.
