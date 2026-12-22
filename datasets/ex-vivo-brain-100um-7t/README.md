This dataset is a 7 T MRI of one complete human brain after death, with 0.1 mm isotropic voxels. A scanner can work on
fixed tissue for days without motion, which living people cannot offer. The result shows brainstem nuclei and other
small structures, and it is meant as an anatomical reference for researchers and clinicians.

## Composition

The brain came from a 58-year-old woman who died of respiratory failure caused by viral pneumonia. She had had lymphoma
and a stem cell transplant but no neurological or psychiatric disease, and the brain looked normal at autopsy. The
release holds four scans of it, together with processed versions.

## Acquisition

The brain was placed in 10% formalin 14 hours after death and stayed in fixative for 35 months. For scanning it sat in
Fomblin, a fluid that gives no MRI signal, inside a custom coil with 31 receive channels. A whole-body Siemens Magnetom
7 T recorded gradient echo (FLASH) scans at flip angles of 15, 20, 25 and 30 degrees. Each took about 25 hours.

From the four scans the authors computed tissue parameters and then a synthetic image at 25 degrees, which has less
noise than any single scan. The derivatives hold this image in its original space and aligned to the MNI template at
0.1, 0.2 and 0.5 mm, smaller copies at 0.2 and 0.5 mm, TIFF slices and videos.

## Known limitations

It is one brain, so it cannot show how anatomy varies. Fixation changes T1 and T2* contrast, so the images do not look
like scans of living tissue. Differences in the transmit field were not corrected. There are no labels or segmentations.
The full-size files need a lot of memory.
