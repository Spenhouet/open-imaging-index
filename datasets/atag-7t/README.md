ATAG ("atlasing of the basal ganglia") is a set of structural brain scans at 7 tesla from three adult age groups. The
University of Amsterdam and the Max Planck Institute in Leipzig shared it in 2014 so that others can build atlases of
small subcortical nuclei, develop segmentation methods and study healthy aging. It is separate from the later AHEAD
database, which involves some of the same authors but used a Philips scanner in Amsterdam and a different sequence.

## Composition

Data are listed for 53 right-handed people without neurological, psychiatric or somatic disease: 30 young (19 to 28
years), 14 middle-aged (40 to 60) and 9 elderly (62 to 75). Each person has a whole-brain MP2RAGE, an MP2RAGE slab and a
multi-echo FLASH slab. The [Dryad](https://doi.org/10.5061/dryad.fb41s) record holds one archive per sequence and age
group, a demographics sheet and the exam cards. Version 2 (2021) replaced the archive with the whole-brain scans of the
young group.

## Acquisition

Everyone was scanned in one session of about 37 minutes on a Siemens Magnetom 7T with a 24-channel head coil. Voxels are
isotropic: 0.7 mm for the whole-brain MP2RAGE, 0.6 mm for the MP2RAGE slab and 0.5 mm for the FLASH slab, which has echo
times of 11.22, 20.39 and 29.57 ms. The tilted slabs cover the basal ganglia. MP2RAGE comes as two inversion images, a
combined image and a T1 map, FLASH as magnitude and phase images, which allow susceptibility mapping. Images are
defaced NIfTI files in standard orientation.

## Known limitations

- The article text reports 10 elderly participants, but its per-person tables, the degrees of freedom of its tests and
  the machine-readable metadata all show 9.
- Groups differ in size, and nobody was between 29 and 39 years old.
- FLASH scans of the young group show more motion artifacts than those of the older groups, and later echoes show more
  than the first.
- Some T1 maps have clipped values in the cerebrospinal fluid. The authors say that gray and white matter are not
  affected.
- The Dryad file list has no segmentations. Probability atlases derived from the scans are published separately.
