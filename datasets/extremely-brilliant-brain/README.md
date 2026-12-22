The Extremely Brilliant Brain is a single intact adult human brain imaged post mortem at 7.72 µm isotropic voxel size
with Hierarchical Phase-Contrast Tomography (HiP-CT), a synchrotron X-ray method. It fills the gap between whole-brain
MRI at about 100 µm and serial-section histology such as BigBrain at 20 µm, and shows white-matter bundles, small vessels
and subnuclei in 3D without cutting the tissue. The team at University College London and the ESRF released it as an
open reference for microscale neuroanatomy and for checking clinical imaging methods. It belongs to the Human Organ
Atlas project.

## Composition

The brain came from a 63-year-old male body donor in the anatomy program of Université Grenoble Alpes, who died of
pancreatic cancer. Apart from one small lesion, the autopsy found no brain disease, so the authors treat it as a healthy
specimen. The release holds the full HiP-CT volume, a paired ex vivo MRI and BIDS metadata.

## Acquisition

The brain was fixed in formalin, moved step by step into 70% ethanol, degassed and set in an agar-ethanol gel. A 3 T
Philips scanner first recorded a sagittal 3D T2-weighted TSE image, reconstructed at about 0.26 mm. HiP-CT followed on
beamline BM18 at the ESRF with a polychromatic beam averaging 111 keV, in 33 overlapping stages over 23 hours. The
volume measures about 18,700 × 18,700 × 21,500 voxels, 13.7 TiB before masking and compression. It is shared as
OME-Zarr (about 2.5 TB zipped) and JPEG2000, and the MRI as NIfTI. The MRI is rigidly registered to the HiP-CT volume,
and the HiP-CT volume is aligned to BigBrain space.

## Annotations

Derived files include a FastSurfer segmentation of a downsampled copy, a manually refined left hippocampus, one large
vessel traced in WEBKNOSSOS, a white-matter mask and a white-matter fiber orientation map for one slice. The analysis
code is on GitHub.

## Known limitations

There is one brain, so it cannot show variation between people. Fixation, dehydration and removal from the skull
shrink and distort tissue, most of all white matter. The masks cover only small regions and were made as
demonstrations. The full volume needs terabytes of storage. The paper is a bioRxiv preprint.
