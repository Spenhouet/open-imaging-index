The Extremely Brilliant Brain is a single intact adult human brain imaged post mortem at 7.72 µm isotropic voxel size
with Hierarchical Phase-Contrast Tomography (HiP-CT), a synchrotron X-ray method. It fills the gap between whole-brain
MRI at about 100 µm and serial-section histology such as BigBrain at 20 µm, and shows white-matter bundles, small vessels
and subnuclei in 3D without cutting the tissue. University College London and the ESRF released it as an open reference
for microscale neuroanatomy and for checking clinical imaging methods.

## Composition

The brain came from a 63-year-old male body donor in the anatomy program of Université Grenoble Alpes, who died of
pancreatic cancer. The autopsy found no brain disease apart from one small cortical lesion, possibly a cavernoma or an
abscess, so the authors treat it as a healthy specimen. The release holds the HiP-CT volume, a paired ex vivo MRI and
BIDS metadata.

## Acquisition

The brain was fixed in formalin, moved step by step into 70% ethanol, degassed and set in an agar-ethanol gel. A 3 T
Philips scanner recorded a sagittal 3D T2-weighted TSE image at about 0.26 mm. HiP-CT followed on ESRF beamline BM18 in
33 overlapping stages over 23 hours. The volume measures about 18,700 × 18,700 × 21,500 voxels, 13.7 TiB uncompressed,
and is shared as OME-Zarr (about 2.5 TB zipped) and JPEG2000. The OME-Zarr holds nine resolutions from 7.72 µm down to
about 2 mm. The 247 µm level, closest to the MRI, is under 1 GB uncompressed. The MRI is rigidly registered to the
HiP-CT volume, which is aligned to BigBrain space.

## Annotations

Derived files include a FastSurfer segmentation of a downsampled copy, a manually refined left hippocampus, the anterior
cerebral artery traced with its branches over 8 cm, a white-matter mask and a white-matter fiber orientation map for one
slab.

## Known limitations

There is one brain, so it cannot show variation between people. Fixation, dehydration and removal from the skull
shrink and distort tissue, most of all white matter. Bubbles caused by radiation during earlier scans of the same brain
sit mainly in the right striatum and the ventricles and cause streak artifacts. Collapsed vessel walls break up parts
of the vessel tracing. The masks cover small regions and were made as demonstrations. The paper is a bioRxiv preprint.
