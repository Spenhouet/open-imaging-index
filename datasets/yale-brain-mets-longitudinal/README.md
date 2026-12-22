Yale-Brain-Mets-Longitudinal holds routine clinical brain MRI of 1,430 patients with brain metastases from Yale New
Haven Hospital, with many follow-up exams per patient. The authors built it so that AI models for the long-term care of
these patients, such as tracking lesions across exams and judging response to treatment, can be trained on real-world
data with mixed scanners and protocols. It is published on The Cancer Imaging Archive and described in an arXiv
preprint.

## Composition

The hospital's records were searched for brain MRI between 2004 and 2023 that looked for metastases. That gave 46,364
exams from 7,111 patients. Manual chart review kept only patients whose metastases were confirmed by imaging or
pathology. For treated patients, exams from the 30 days before radiosurgery, whole-brain radiotherapy or surgery were
kept, together with every later follow-up. The result is about 11,900 exams, a median of six per patient and up to 66.
The paper reports 819 women and 611 men, with a median age of 64 at the first exam.

## Acquisition

Each exam has up to four axial sequences: T1-weighted before and after contrast, T2-weighted and FLAIR. Only 1,153
patients have all four somewhere in their history, and many single exams have fewer. Most exams ran on Siemens or GE
scanners at 1.5 or 3 T, and about 800 were done at outside facilities. Most volumes are 5 mm slices. Files are NIfTI,
skull-stripped with HD-BET to remove the face. A spreadsheet lists age and sex per exam, plus vendor, model, field
strength, 2D or 3D acquisition, site, slice thickness and spacing, and TR, TE and TI for each file.

## Annotations

There are no lesion masks or radiology reports. The labels are limited to the confirmed diagnosis and the exam
metadata.

## Known limitations

The release has no primary cancer type, treatment details or outcomes. The sources disagree on the counts: 11,892 or
11,884 exams and 33,811 or 33,812 files. In the spreadsheet, 506 patients have different sex values across their
exams, and a few ages are implausible, including negative values. The paper says every patient has all four
sequences, which the file listing does not bear out. Data come from one hospital system, and the code for sequence
sorting and skull stripping is only available on request.
