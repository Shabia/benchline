# Biomarker reference

The biomarker catalogue Optimal uses, and how biological age is estimated.

> **Demo data.** Ranges below are typical adult laboratory ranges, rounded for the demo. Real labs publish their own ranges and these vary. Optimal ranges are the kind commonly quoted in longevity writing and are **not clinical targets**. Nothing here is medical advice.

## Catalogue

`*` marks an input to the biological age estimate.

| Biomarker | Short name | Category | Unit (SI) | Reference range | Optimal range | Retest (days) |
| --- | --- | --- | --- | --- | --- | --- |
| Albumin* | Albumin | Liver | g/L | 35 to 50 | 42 to 50 | 365 |
| Alkaline phosphatase* | ALP | Liver | U/L | 30 to 130 | 40 to 90 | 365 |
| Alanine aminotransferase | ALT | Liver | U/L | up to 40 | up to 25 | 365 |
| Creatinine* | Creatinine | Kidney | µmol/L | F 45 to 90; M 60 to 110 | F 55 to 80; M 70 to 100 | 365 |
| Fasting glucose* | Glucose | Metabolic | mmol/L | 3.9 to 5.5 | 4.2 to 5.0 | 180 |
| Glycated haemoglobin* | HbA1c | Metabolic | mmol/mol | 20 to 41 | 28 to 36 | 180 |
| C-reactive protein (high sensitivity)* | hs-CRP | Inflammation | mg/L | up to 5.0 | up to 1.0 | 365 |
| Lymphocytes* | Lymphocyte % | Blood count | % | 20 to 40 | 25 to 35 | 365 |
| Mean cell volume* | MCV | Blood count | fL | 80 to 100 | 85 to 95 | 365 |
| Red cell distribution width* | RDW | Blood count | % | 11.5 to 14.5 | 11.5 to 13.0 | 365 |
| White blood cell count | WBC | Blood count | 10⁹/L | 4.0 to 11.0 | 4.0 to 7.0 | 365 |
| Total cholesterol | Total cholesterol | Lipids | mmol/L | up to 5.0 | 3.5 to 4.5 | 365 |
| LDL cholesterol | LDL | Lipids | mmol/L | up to 3.0 | up to 2.0 | 365 |
| HDL cholesterol | HDL | Lipids | mmol/L | F from 1.2; M from 1.0 | from 1.4 | 365 |
| Triglycerides | Triglycerides | Lipids | mmol/L | up to 1.7 | up to 1.0 | 365 |
| Systolic blood pressure | Systolic BP | Cardiovascular | mmHg | 90 to 135 | 105 to 120 | 30 |
| Vitamin D (25-OH) | Vitamin D | Vitamins and minerals | nmol/L | 50 to 175 | 75 to 125 | 365 |
| Ferritin | Ferritin | Vitamins and minerals | µg/L | F 15 to 150; M 30 to 400 | 50 to 150 | 365 |

Where a person's sex is `not_set`, show the wider of the two ranges and say so.

## Biological age: biomarkers only

### Design decision
Many biological age tools put **chronological age** into the formula (for example PhenoAge includes age as an input). That ties the result to the person's birthday. The product decision for Optimal is the opposite: **biological age is estimated from biomarkers alone**. Optimal never asks for or stores date of birth or age.

### Method: Klemera-Doubal, biomarker-only form
The Klemera-Doubal method (KDM, 2006) is a published, widely used approach. In its full form it combines biomarkers with chronological age; it also has a form that uses biomarkers only, which Optimal uses.

For each input biomarker *j*, a reference population gives a straight-line fit of how the marker changes with age: **x = q + k × age**, with residual spread **s**. A person's biological age is then:

**Biological age = Σ (xⱼ − qⱼ) · kⱼ / sⱼ²  ÷  Σ (kⱼ / sⱼ)²**

In plain words: each marker "votes" for the age at which an average person would have that value, and markers that track age more tightly get a bigger vote.

**Inputs (9):** albumin, alkaline phosphatase, creatinine, fasting glucose, HbA1c, hs-CRP, lymphocyte %, MCV, RDW. hs-CRP is log-transformed before use.

**Coefficients:** the demo uses **illustrative** q, k and s values in mock data (`src/mocks/`). They are plausible, not fitted to a real population, and must be labelled as such in the UI and the code.

**Minimum data:** 7 of 9 inputs measured within 365 days. Fewer means "Not enough data".

**Uncertainty:** show a range (for example "47 to 53"), not just one number.

**Drivers:** show how many years each input adds or subtracts relative to the population average. This is what makes the number explainable.

### What it can and cannot claim
The UI and copy must stay within these limits.

| It can say | It must not say |
| --- | --- |
| "Your biomarkers look most like those of a typical person aged about 50 in the reference population." | "Your body is 50 years old." |
| "Estimated from 9 blood markers. Range 47 to 53." | A single precise number with no range. |
| "Albumin and hs-CRP pulled the estimate up most." | That a marker *causes* ageing. |
| "This changed by 2 years since your last estimate." | Life expectancy, mortality risk or disease risk. |
| "This is an estimate for interest, not a diagnosis." | Any treatment advice. |

Because no chronological age is used, Optimal does **not** show "years older or younger than your age". It shows the estimate, its range, its drivers and its change over time.

**Honest caveat to keep in the UI:** the method is calibrated against how markers change with age across a population, so it still reflects ageing *on average*. It does not use the person's own age.

### Sources
- Klemera P, Doubal S. A new approach to the concept and computation of biological age. *Mechanisms of Ageing and Development*, 2006.
- Levine ME et al. An epigenetic biomarker of aging for lifespan and healthspan (PhenoAge). *Aging*, 2018. (Reference only; not used because it includes chronological age.)
- Overview: [Progress in biological age research](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10130645/).
- Open implementation of KDM for reference: [bioage on GitHub](https://github.com/bjb40/bioage).
