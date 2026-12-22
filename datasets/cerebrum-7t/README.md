The 7 tesla anatomical scans behind CEREBRUM-7T, a deep learning method from the University of Glasgow that segments a
whole brain volume in one pass. The release has two parts. The full cohort is on
[EBRAINS](https://search.kg.ebrains.eu/instances/2b24466d-f1cd-4b66-afa8-d70a6755ebea) under controlled access, and a
small open sample with manual labels is on [OpenNeuro](https://openneuro.org/datasets/ds003642).

## Composition

The cohort has 142 scans of 76 adults, men and women, so some people were scanned more than once. The paper used 110 scans
for training, 6 for validation and 26 for testing. The OpenNeuro sample has three subjects with one scan each, about
0.35 GB in total. The paper also uses two other collections, [AHEAD](https://doi.org/10.21942/uva.10007840) and four scans
by Schneider and colleagues. They are not part of this release.

## Acquisition

All scans come from one Siemens Magnetom Terra 7T with a 32-channel head coil at the Imaging Centre of Excellence in
Glasgow. The MP2RAGE sequence has 0.63 mm isotropic voxels. Each scan is shared as the two inversion images and the
combined T1-weighted image, in NIfTI files without preprocessing.

## Annotations

Six classes are labeled: gray matter, white matter, ventricles, cerebellum, brainstem and basal ganglia. The training
labels are automatic, built from several tools and corrected by hand only where needed. Results from FreeSurfer 6 and 7,
Nighres and a further custom pipeline are included for comparison. In the three open subjects, one author also outlined
eight small regions, five slices each, and a radiologist reviewed them.

## Known limitations

- The authors call the training labels inaccurate. Vessels, for example, are often marked as gray matter.
- Manual labels cover small patches, not whole brains.
- Sex counts, ages and health status are not published.
- The paper is inconsistent about the split. Its text also mentions 120 training scans, and some results cover 18 test
  scans.
- Sources disagree on whether the EBRAINS release holds the masks predicted by CEREBRUM-7T. The dataset page lists them,
  the project website limits them to the test scans, and the data descriptor's file list leaves them out.
