This small dataset holds three very sharp brain images of one living person. At voxel sizes far below half a millimeter
a scan takes so long that small head movements blur it. The authors followed the head with quick images of the fat in
the scalp, corrected the motion afterwards, and published the images to show what 7 T can deliver this way.

## Composition

The volunteer was a healthy man aged 34. The release has three NIfTI files, one for each type of scan, together about
0.4 GB.

## Acquisition

All scans were made in Switzerland on a head-only Siemens 7 T with a 32-channel receive coil. No extra tracking hardware
was used.

The T1-weighted MP2RAGE has 0.35 mm isotropic voxels and combines four scans from two sessions, 124 minutes in total.
The turbo spin echo scan has 0.38 mm isotropic voxels and is the average of two scans that took 58 minutes together. The
T2*-weighted gradient echo scan took 42 minutes, and its file has 0.38 mm isotropic voxels.

## Known limitations

There is one person, so the images cannot show how brains differ. The paper is not consistent about the gradient echo
scan: the abstract says 0.38 mm and the methods say 0.35 mm. Only the final corrected images are shared, without the raw
data. The estimated head motion is shown only as figures in the paper's supplement. The paper also shows a T1 map and a
hand-drawn hippocampus, which are not among the files.
