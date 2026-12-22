This is a set of post-mortem brain scans from Zhejiang University: six right hemispheres of Chinese donors, each scanned
at 7 T with five kinds of MRI. The authors made it because open ex vivo datasets often hold a single contrast and rarely
include Asian donors. It also comes with an averaged template that helps register ex vivo scans to standard space.

## Composition

The hemispheres come from a national brain tissue bank. Five donors were men and one was a woman, aged 48 to 69. Five
had cancer and one died after shock with respiratory failure. The neuropathology exam found nothing significant in the
brains. For every specimen the release has raw images, fitted maps and masks. The maps cover diffusion tensor and
diffusion basis spectrum measures, fiber density, susceptibility, T1, T2 and T2*. Templates averaged over all six are in
MNI152 space.

## Acquisition

Tissue was fixed in 6% paraformaldehyde for 28 days, rinsed in saline and scanned in Fomblin. The scanner was a Siemens
MAGNETOM 7T with a 32-channel head coil. The protocol has a 3D T2-weighted scan, diffusion with 60 directions at b=6000,
inversion recovery at four inversion times, spin echo at five echo times and gradient echo at 12 echo times. Files are
NIfTI but not in BIDS layout.

## Annotations

An nnU-Net separated gray and white matter. One MRI physicist outlined deep structures and eight hippocampal regions by
hand. All six specimens have hippocampus masks, but only Subject4 has files for the deep gray matter and corpus
callosum. Its archive also holds two traced fiber bundles.

## Known limitations

Six donors and one hemisphere each cannot show how brains vary. Fixed tissue has much shorter relaxation times and
slower diffusion than living tissue. The T1 and T2 mapping slices are far apart in the files, 4.08 mm or 6 mm, although
the paper lists a slice size of 1.2 mm. Subject3 has 15 non-diffusion volumes, the others 20. The figshare description
promises raw data for one specimen only, but the archives hold it for all six. One duplicate template file,
T2w_WTT_6s.nii.gz in the susceptibility folder, is empty.
