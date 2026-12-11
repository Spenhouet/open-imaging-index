Open-H-MRD is a planned open collection of raw MRI scanner data, one of the initiatives of the Open-H community. Its aim
is a large, searchable pool of multi-coil k-space that companies and research groups may both use, so that models for
image reconstruction, faster scanning and analysis in the raw data domain can be trained and shipped. NVIDIA sponsors
the effort, converts and prepares submissions, and plans to publish example models and training code. The steering
group comes from NVIDIA, NYU Grossman School of Medicine and NHLBI/NIH.

The project is collecting data now. A call for proposals went out in December 2026, and anyone holding suitable raw
data is invited to propose a contribution through the project's GitHub repository. Accepted contributors become
co-authors of the dataset paper and get early access to the data and model checkpoints.

## Composition

No data has been released yet, so there are no counts. The call puts every body region in scope, from brain, spine and
joints to heart, abdomen, pelvis, fetus and whole body, and welcomes all field strengths and vendors. Both fully
sampled and undersampled acquisitions are accepted. Contributions of hundreds of cases from widely used sequences are
preferred.

## Acquisition

Each contribution is raw single- or multi-coil k-space with its calibration data, such as noise scans and coil
sensitivity maps, plus as much scan metadata as possible. The preferred format is ISMRMRD (MRD). Vendor raw formats
are accepted and converted with help from the project team. Undersampled data must name a reconstruction method that
works for it, for example GRAPPA or SENSE.

## Annotations

Optional extras include reconstructed images, demographics, diagnoses, segmentations, anonymized radiology reports and
clinical measurements, delivered as metadata next to the raw data.

## Known limitations

The timeline is tentative. The repository README and the PDF of the call give different dates, and this entry follows
the README: proposals close February 19, 2027, and the release is planned for May 13, 2027. OpenMDW 1.1 is the default
license, but custom licenses may be accepted case by case, so the terms of single contributions can differ. All data
must be anonymized before submission, and the project team audits each sample.
