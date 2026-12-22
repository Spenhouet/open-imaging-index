The Kenshu dataset is a deep recording of a single brain. One man, who is also the first author of the paper, watched
the same movie clips again and again in a 7 T scanner. The goal was a way to image blood volume (VASO) and blood
oxygenation (BOLD) at the scale of cortical layers in the entire brain instead of a small slab.

## Composition

The main participant is sub-02, a healthy 23-year-old man with 13 sessions. The first three tested protocols with finger
tapping and checkerboards, and the other ten hold the movie runs, 51 according to the paper. Two more folders, sub-01
and sub-03, hold early test scans.

## Acquisition

Functional scans were made at Scannexus in Maastricht on a Siemens Magnetom 7 T with a 32-channel receive coil. The main
VASO protocol has a nominal resolution of 0.84 mm isotropic, 112 slices and a volume time of 5.1 seconds, and a run
lasts 15 minutes. The files have 0.816 × 0.816 × 0.87 mm voxels. The movies are clips from the Human Connectome Project
7 T protocol. T1-weighted scans of sub-02 come from a 3 T Siemens Prisma at 0.8 mm. Faces were removed.

## Annotations

The derivatives include motion-corrected and BOLD-corrected series, gray and white matter segmentations, cortical
layers, atlas labels, eye tracking, vascular reactivity and signal quality maps. Physiological recordings are in the
source data.

## Known limitations

This is mostly one person, so it says nothing about differences between people. The authors call the sub-01 data too
full of artifacts for neuroscience use. The participant table has one row, a 29-year-old woman, which does not match the
paper. The repetition time in the file headers is wrong, as the README warns.
