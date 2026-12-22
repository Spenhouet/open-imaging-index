NextBrain holds serial histology and ex vivo MRI of five human brain hemispheres, with brain regions labelled on the
sections. A team led from University College London made it to build a probabilistic atlas that can segment small brain
regions in ordinary MRI scans. The donor images, the labels and the derived atlas are published together.

## Composition

The five donors were three women and two men aged 78 to 94. Each gave one hemisphere with half of the cerebellum and
brainstem. They were neurologically normal, but one had an undiagnosed tumour of about 10 mm in the white matter. The
repository holds one T2-weighted MRI per case with FreeSurfer output, the stained sections, their label maps,
photographs of the tissue at several cutting stages, the atlas and the segmentation code.

## Acquisition

The fixed hemispheres were scanned on a 3 T Siemens MAGNETOM Prisma at 0.4 mm isotropic resolution, cut into 10 mm slabs
and embedded in paraffin blocks. Pairs of neighbouring 25 µm sections were stained with H&E and Luxol fast blue (LFB),
every 0.25 mm in blocks with subcortical, brainstem or medial cerebellar structures and every 0.5 mm elsewhere. A
flatbed scanner digitised them at about 4 µm per pixel.

## Annotations

The labels cover 333 regions, 299 subcortical and 34 cortical, drawn on the LFB sections. One section in four was
segmented first, by hand or with a U-Net, a tool filled in the sections between, and the results were corrected by
hand. The split of the cortex into regions comes from FreeSurfer on the MRI, not from the histology.

## Known limitations

- Five older donors cannot represent the variation of the population.
- The label archive has label maps from cerebellum and brainstem blocks for only one case (P57-16). For the other four
  it holds maps from cerebrum blocks only.
- Registration of histology to MRI has a mean error of 0.99 mm. Sections show folds, tears and uneven staining.
- The atlas describes the left hemisphere only, with right hemispheres mirrored.
- Agreement between annotators was not measured.
- The registered images sit in separate [GitHub repositories](https://github.com/UCL/NextBrain-Case-1) without a stated
  license. The labels of a public 100 µm ex vivo scan used for testing are a separate dataset on
  [OpenNeuro](https://openneuro.org/datasets/ds005422/versions/1.0.1).
