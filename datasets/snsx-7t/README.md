SNSX holds one T1-weighted 7 T brain scan for each of 32 healthy adults. The group at Western University first used the
scans to show the zona incerta and its neighbors, small deep structures that matter for deep brain stimulation. The
public release adds point landmarks, so the scans can also be used to measure how well registration software aligns
brains.

## Composition

There are 12 women and 20 men aged 20 to 70, with a mean age of 46.2 years. All are right-handed. Each has one scan.
Age, sex and handedness are listed per person.

## Acquisition

Scans were made on a head-only Siemens Magnetom 7 T with an 8-channel transmit and 32-channel receive coil. The sequence
was MP2RAGE at 0.7 mm isotropic. Images were corrected for gradient nonlinearity before release.

## Annotations

Raters marked 32 anatomical fiducials (AFIDs) in every scan using 3D Slicer. Nine people took part, three of them
experts, and each scan was marked three times by one expert and two novices. That gives 3,072 points. The release holds
the individual placements and their mean, which acts as the ground truth. Placements more than 10 mm away from the
ground truth were removed.

## Known limitations

The protocol also included a T2-weighted SPACE scan and an SA2RAGE field map, but neither is part of the release. All
data come from one scanner. The landmarks are points only, so there are no outlines of the zona incerta or other
structures. The README names 3D Slicer 4.10.0 while the paper names 4.8.1.
