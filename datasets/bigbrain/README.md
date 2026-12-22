BigBrain is one complete adult human brain, cut into 7,404 stained sections and rebuilt as a 3D volume at 20 µm. It lets
users look at cell density and cortical layers in any cutting plane, which 2D atlases cannot offer, and it serves as an
anatomical reference for lower-resolution MRI. Forschungszentrum Jülich and the Montreal Neurological Institute released
it in 2013 and still add files.

## Composition

The donor was a 65-year-old man with no neurological or psychiatric disease in the clinical records. The 2015 release
holds the aligned sections in three planes, 125 blocks at 40 µm, whole-brain volumes from 100 to 1000 µm, detail regions
such as the hippocampus and cerebellum, and the MRI. Volumes come in the original histological space and in two MNI
spaces. OME-Zarr copies, including the full 20 µm volume, were added in 2026.

## Acquisition

The brain was fixed in formalin, scanned by MRI outside the skull at 0.444 mm, and embedded in paraffin. It was cut
coronally at 20 µm. A silver stain by Merker made cell bodies dark on a light background. A flatbed scanner digitized the
sections at 10 µm. Tears and folds were repaired by hand and by software, then the sections were aligned to the MRI and
their brightness was evened out. A separate folder has a few sections at 1 µm.

## Annotations

The release adds a volume with nine tissue classes, cortical surfaces, and six cortical layers predicted by a neural
network trained on manual labels. Hippocampal subfields and several published surface atlases mapped onto BigBrain are
also included.

## Known limitations

There is one brain, so it cannot show variation between people. Removal, fixation and mounting deformed the tissue. The
model is visibly asymmetric, and no MRI from before the removal exists to correct it. Some tears and small shifts between
sections remain. Single cell bodies are hard to separate at 20 µm. The 2013 and 2015 releases use different alignments,
so their files do not match. The raw folder lists 7,353 section files, 51 fewer than were cut. The 1 µm scans are
unaligned and lost quality because the stain crystallized. The scanner model of the MRI is not stated in the open
sources.
