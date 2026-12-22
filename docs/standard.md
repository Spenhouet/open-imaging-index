# Data standard

Every dataset is one folder in `datasets/`. The folder name is the dataset id.

```
datasets/brats-2021/
  dataset.yaml   what the dataset is, where to get it, which license applies
  README.md      the description, in your own words
  stats.csv      numbers about the cohort, one per row
```

Licenses live in `licenses/`, one file per license, so that many datasets can share one breakdown. Allowed values for every field live in `vocab/`. The site, the checker (`bun run validate`) and the JSON Schemas in `schema/` all read these same files.

## dataset.yaml

| Field                                       | Required | Notes                                                                                                                                                                                                                           |
| ------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                        | yes      | Lowercase letters, digits and dashes. Equals the folder name.                                                                                                                                                                   |
| `name`                                      | yes      | Short name, at most 60 characters.                                                                                                                                                                                              |
| `full_name`                                 |          | The long name, if there is one.                                                                                                                                                                                                 |
| `summary`                                   | yes      | 50 to 320 characters. Leads with what the data is and what it was collected for. See [The summary](#the-summary).                                                                                                               |
| `homepage`                                  | yes      | The official page of the dataset.                                                                                                                                                                                               |
| `doi`                                       |          | Bare DOI, e.g. `10.7937/K9/TCIA.2015.LO9QL9SX`.                                                                                                                                                                                 |
| `year`                                      | yes      | Year of the first public release. `updated` holds the year of the latest release. For an announced dataset, the year it was announced.                                                                                          |
| `version`, `status`                         |          | `status` is `announced`, `active`, `superseded` or `retired`. See [Announced datasets](#announced-datasets).                                                                                                                    |
| `planned_release`                           |          | Announced datasets only: the target release date the provider states, `YYYY-MM-DD`.                                                                                                                                             |
| `call_for_data`                             |          | The provider invites others to contribute data: `url` where contributors start, `until` for the deadline the provider states, and a short `note` on who may contribute and what is wanted.                                      |
| `creators`                                  | yes      | Groups or people who made the dataset.                                                                                                                                                                                          |
| `species`                                   |          | Defaults to `human`.                                                                                                                                                                                                            |
| `modalities`                                | yes      | `vocab/modality.yaml` (DICOM modality codes, local ids where DICOM has none).                                                                                                                                                   |
| `contrasts`, `tracers`                      |          | `vocab/contrast.yaml`, `vocab/tracer.yaml`.                                                                                                                                                                                     |
| `anatomy`                                   | yes      | `vocab/anatomy.yaml`. May be left out for an announced dataset.                                                                                                                                                                 |
| `conditions`, `tasks`, `formats`, `vendors` |          | `vocab/condition.yaml`, `vocab/task.yaml`, `vocab/format.yaml`, `vocab/vendor.yaml`.                                                                                                                                            |
| `countries`                                 |          | ISO 3166-1 alpha-2 codes.                                                                                                                                                                                                       |
| `field_strengths`                           |          | Tesla, e.g. `[1.5, 3]`.                                                                                                                                                                                                         |
| `specimen`                                  |          | `in_vivo` for living people, `ex_vivo` for post-mortem or excised tissue and tissue sections (`vocab/specimen.yaml`). Both if the dataset mixes them.                                                                           |
| `voxel_sizes`                               |          | Voxel size per contrast. See [Voxel sizes](#voxel-sizes).                                                                                                                                                                       |
| `size_gb`                                   |          | Download size.                                                                                                                                                                                                                  |
| `access`                                    | yes      | `type` from `vocab/access.yaml` and the `url` where access starts.                                                                                                                                                              |
| `licenses`                                  | yes      | One entry per license. With several licenses, `applies_to` says which part of the data each covers.                                                                                                                             |
| `license_combine`                           |          | `all` (default) when each license covers a different part of the data, `any` when the same data is offered under alternative licenses. The site combines answers with the most restrictive or the friendliest rule accordingly. |
| `citation`                                  |          | `text` and/or `bibtex`, as the creators ask to be cited.                                                                                                                                                                        |
| `sources`                                   | yes      | One entry per document that `stats.csv` rows point to. The key names the document, e.g. `baid2021` or `tcia-brats2021`, never its kind like `paper`. `kind` is `paper`, `website`, `data` or `computed`.                        |
| `related`                                   |          | Ids of related datasets in this index.                                                                                                                                                                                          |
| `verified`                                  | yes      | The `date` someone last checked the entry against its sources, and their GitHub handle in `by`.                                                                                                                                 |

Values in the vocabulary lists (`contrasts`, `conditions`, ...) are filled in automatically from `stats.csv`, so a value that appears there does not have to be repeated in `dataset.yaml`.

### Voxel sizes

Each entry under `voxel_sizes` names a `contrast` (or a `modality` for images without one, such as PET), up to two sizes, and where they come from.

- `acquired`: the size that was scanned, only when a source states it. Three edges in mm: in-plane, in-plane, slice thickness.
- `file`: the voxel grid of the shared files, from a source or read from openly downloadable files. Scanners and pipelines often interpolate, so this can be finer than what was scanned.
- `source` and `where`: a key under `sources`, and the table, section or files. When only some files were read, `where` says how many.

Add one entry per distinct size when a contrast has several, and leave out sizes that no source gives. The voxel size filter compares the longest edge, so 0.5 × 0.5 × 3 mm counts as 3 mm. It uses `acquired` where known and `file` otherwise.

### Announced datasets

A dataset that a provider has announced in public but not released yet can be listed with `status: announced`, so people who want to use or contribute to it can find it early. Its `access.type` is `not_released`, and it has no `stats.csv`, because there is nothing to count yet. It describes what the provider has committed to in writing: the modality, the planned license, the timeline, and whether data contributions are welcome (`call_for_data`). `anatomy` may be left out when the provider puts any body part in scope. When the data is released, the entry switches to `active`, `year` becomes the release year, `planned_release` is removed, `access` gets its real type and the numbers go into `stats.csv`.

### The summary

The summary is what people read on the dataset card, in search results and in search engines, usually right under the dataset's name. Its first words must answer: what is this data, and what was it collected for?

1. Start with what the data is: the kind of imaging and the people, condition or body part it covers. Example: "Brain MRI and amyloid PET from older adults with preclinical Alzheimer's disease".
2. Then say why it exists or what it supports: the study question, the trial, the challenge task or the clinical use. Example: "..., collected in a prevention trial testing whether solanezumab slows cognitive decline."
3. Only then, if room is left, add the most useful detail: size, follow-up, annotations, sites.

Do not start the summary with:

- the dataset's name, acronym or long name. The page already shows them above the summary.
- a number: a count of subjects or images, a year, a field strength.
- acquisition details: scanner, field strength, sequences, protocol.
- packaging words such as "Dataset of", "This dataset", "Data from", "Shared data package", "Collection of", "Archive of", "Release of".
- the institution, consortium or funder.

Write plain words for a researcher from a neighboring field. Spell out abbreviations other than modality names (MRI, CT, PET) on first use, and leave out marketing words such as "large-scale" or "unique".

| Instead of                                                                                    | Write                                                                                                                                         |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared data package of the A4 study: amyloid PET, MRI and cognition of 1,169 older adults.    | Amyloid PET, brain MRI and cognitive tests from a prevention trial of solanezumab in older adults with preclinical Alzheimer's disease.       |
| Serial safety MRI at 1.5 T or 3 T (FLAIR for ARIA-E, T2\*-GRE for ARIA-H) of 3,285 people ... | Safety brain MRI from an anti-amyloid antibody trial, read for brain swelling and microbleeds (ARIA) during treatment of Alzheimer's disease. |

`bun run validate` rejects a summary that starts with the name, a number or a packaging word, and warns when the first words are mostly numbers or acquisition details.

## stats.csv

A table with six columns. Each row is one number.

```csv
measure,by,value,source,where,note
subjects,,1251,baid2021,Table 1,
subjects,sex=female,512,baid2021,Table 2,
subjects,contrast=FLAIR,1251,baid2021,Section 2.1,
subjects,sex=female;age=60-69,118,baid2021,Table 2,
age_mean,,58.9,baid2021,p. 4,
```

| Column    | Meaning                                                                                                                                                |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `measure` | What is counted or summarized, from `vocab/measures.yaml`: `subjects`, `studies`, `scans`, `images`, `slides`, or an age statistic such as `age_mean`. |
| `by`      | The breakdown. Empty means the whole dataset. Otherwise `dimension=value` pairs joined with `;`. Dimensions are listed in `vocab/dimensions.yaml`.     |
| `value`   | The number. Write `~600` when the source only gives an approximate number.                                                                             |
| `source`  | The key of one document under `sources` in `dataset.yaml`.                                                                                             |
| `where`   | Where in that document the number is: `Table 2`, `Figure 3`, `p. 4`, `Section 2.1`. Empty only when the document is a short web page.                  |
| `note`    | Optional. Quote the column in CSV if it contains a comma.                                                                                              |

### Dimensions

| Dimension                                | Values                                                                | How several values combine in a filter    |
| ---------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------- |
| `modality`                               | `vocab/modality.yaml`                                                 | all (subject has every selected modality) |
| `contrast`                               | `vocab/contrast.yaml`                                                 | all                                       |
| `contrast_set`                           | contrasts joined with `+` in alphabetical order, e.g. `FLAIR+T1w+T2w` | the exact set a subject has               |
| `tracer`                                 | `vocab/tracer.yaml`                                                   | all                                       |
| `anatomy`, `condition`, `vendor`, `view` | their vocabulary files                                                | any                                       |
| `sex`                                    | `female`, `male`, `other`, `unknown`                                  | any                                       |
| `age`                                    | bins in completed years: `60-69`, `90+`, `0-0.5`                      | any                                       |
| `field_strength`                         | tesla, e.g. `3`                                                       | any                                       |
| `country`                                | ISO 3166-1 alpha-2                                                    | any                                       |
| `split`                                  | `train`, `validation`, `test`                                         | any                                       |

`sex`, `age`, `contrast_set`, `country` and `split` are partitions: every subject has exactly one value, so their counts add up to at most the total. The other dimensions can overlap. A subject can have several contrasts or conditions.

### Three levels of detail

The site answers questions like "datasets with at least 500 subjects that have both T1w and FLAIR and are aged 60 to 80". How exact the answer is depends on what `stats.csv` contains.

1. **Totals per value.** `subjects,contrast=T1w,...` and `subjects,contrast=FLAIR,...`. The site can only give a range for subjects with both, using the Fréchet bounds: at least `T1w + FLAIR − total`, at most the smaller of the two.
2. **Contrast combinations.** `subjects,contrast_set=FLAIR+T1w,...` for every combination that occurs. Answers about contrasts become exact. This is the most useful extra for machine learning and usually easy to get.
3. **Cross tables.** Rows with several dimensions, like `sex=female;age=60-69`. Answers for those combinations become exact.

Add whatever the sources report. Every row narrows the range shown to users.

### Checks

`bun run validate` runs on every pull request. It checks that:

- every value is in its vocabulary, every source key exists and no row is repeated
- source keys name a document rather than a kind (`paper`, `website` are rejected) and no two keys share a url
- no count is larger than its total, partition counts do not add up to more than the total
- no cross-table row is larger than one of its single-dimension rows
- a contrast count is at least the sum of the contrast sets that contain it
- age statistics are in order (minimum ≤ median ≤ maximum)

## Where numbers may come from

The index publishes aggregate numbers only, never data about individual subjects. A number may come from:

- the dataset's own documentation, website or data descriptor paper (`kind: paper` or `website`)
- metadata files that anyone can download under a public license without registering or signing anything, e.g. a `participants.tsv` under CC0, CC BY or CC BY-NC (`kind: computed`, with the file in `url` and the columns used in `where`)

A number may **not** be computed from data you received under a data use agreement, registration terms or any other contract. Most of those agreements forbid passing on information derived from the data, even counts.

Counts that you compute yourself for a combination of two or more dimensions are left out when they are below 10, because small cells can identify people. The checker enforces this for `computed` sources. Numbers copied from a publication stay as published.

## licenses/*.yaml

Each license file answers the same questions, listed in `vocab/license-rules.yaml`. Every answer is `yes`, `no`, `conditional` (yes, with a condition stated in the note) or `unspecified` (the text is silent).

```yaml
id: LicenseRef-Example-DUA # SPDX id, or LicenseRef-<name> for a custom agreement
name: Example Data Use Agreement
url: https://example.org/dua.pdf
version: 'v2, March 2024'
summary: Plain-language summary in one to three sentences.
purpose: research # any | research | noncommercial | noncommercial_research | health_research | approved_project
rules:
  commercial_use:
    value: 'no'
    quote: The data may be used for non-commercial research purposes only.
  model_training:
    value: unspecified
  # ... every rule from vocab/license-rules.yaml
commercial_license:
  available: 'yes'
  url: https://example.org/commercial
verified:
  date: '2026-01-31'
  by: your-github-handle
```

Rules of thumb:

- Quote the sentence an answer is based on. If a quote comes from somewhere else than the license text, add its `source` url.
- `unspecified` is a real answer. Do not turn silence into `yes` or `no`.
- A "no" for a duty (no signed agreement, no ethics approval) needs no quote. The evidence is that the text does not ask for it.
- Where the provider sells a commercial license, record it under `commercial_license`.
- `product_validation` asks whether the data may be used to test or validate a product (for example a performance study for regulatory clearance) when the data does not become part of the product. It is judged on its own: a non-commercial clause alone does not make it `no`. Answer `no` only with a quote that rules out testing, validation, regulatory use or use by companies, and `unspecified` when the text does not address it. The checker enforces this.

The site combines the answers of all licenses of a dataset: the most restrictive one per rule when every license applies to some part, the friendliest one when they are alternatives (`license_combine: any`). Rules map to [GA4GH Data Use Ontology](https://github.com/EBISPOT/DUO) codes where one exists.

### Datasets without published terms

Some datasets are described in a paper but have no license and no data use terms: they are shared on request at the
data holder's discretion (`access.type: on_request`) or not shared at all (`access.type: not_shared`). They use
`licenses/LicenseRef-No-Published-Terms.yaml`, where every rule is `unspecified` and the purpose is `unspecified`.
Use it only after checking the paper's data availability statement, the dataset website and the repository for a
license. A plain "all rights reserved" or a data availability sentence without terms also counts as no published
terms.

## Vocabularies

Every file in `vocab/` lists terms with an `id`, a `label` and optional `description`, `synonyms`, `parent` (a broader term in the same file) and `mappings` to other vocabularies.

| File             | Based on                                                                     |
| ---------------- | ---------------------------------------------------------------------------- |
| `modality.yaml`  | DICOM Modality (0008,0060), local ids where DICOM has none                   |
| `contrast.yaml`  | BIDS suffixes for MR, local terms for CT phases, stains and ultrasound modes |
| `anatomy.yaml`   | UBERON                                                                       |
| `condition.yaml` | MONDO, HPO for findings                                                      |
| `sex.yaml`       | BIDS `participants.tsv` levels                                               |
| `vendor.yaml`    | normalized names, raw DICOM Manufacturer strings as synonyms                 |

SNOMED CT and ICD-O terms are not embedded, because their licenses restrict redistribution.

To add a term, prefer the upstream code: if BIDS, MONDO or UBERON has the concept, use it and add the mapping. Look up ids with `bun run lookup "glioma" mondo`. Term ids are never deleted. A replaced term keeps its id and gets a description that points to the new one.
