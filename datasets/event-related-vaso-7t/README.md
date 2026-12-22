This dataset holds layer-level functional MRI of ten people who saw and felt short stimuli. Blood volume imaging with
VASO usually relies on long stimulation blocks. The researchers collected these runs to test whether it also works with
brief events, which would open it to more kinds of experiments.

## Composition

Ten right-handed people aged 23 to 31 took part. There are 67 functional runs, between 3 and 12 per person. Three people
have two sessions. Four people have MP2RAGE anatomy in the release.

## Acquisition

Scans were made on a Siemens Magnetom 7 T at Scannexus in Maastricht with a 32-channel receive coil. The functional
images have 0.875 × 0.875 × 0.88 mm voxels in 16 slices. Every file alternates volumes in which the blood signal is
nulled with volumes in which it is not, so one run gives both a blood volume and a BOLD series once they are split.
MP2RAGE files have 0.7 mm isotropic voxels.

The stimulus was a checkerboard flickering at 16 Hz together with a 25 Hz vibration at the fingertips of the left hand.
Some runs were visual only. Block runs switched every 30 seconds. Event runs had 84 trials of 2 seconds, with pauses of
3 to 10 seconds in between.

## Annotations

The derivatives hold stimulus design files, a table of fitted response time courses and folders per person for the
analysis, including hand-drawn region masks.

## Known limitations

The participant table lists three women and seven men, while the preprint says two women. The authors left sub-10 out of
their analysis because of strong head motion, but the data are included. The functional files need splitting before use.
Only a slab of the brain was scanned.
