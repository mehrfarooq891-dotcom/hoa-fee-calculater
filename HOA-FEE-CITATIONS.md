# HOA fee figures — verified sources and correction (2026-12-17)

Content/citations only. No design or AdSense change.

## $137/month median — verified
The median monthly HOA/condo fee of $137 is from the U.S. Census Bureau American Community Survey (ACS) 2025 1-year estimates, table B25143. It is a median across owner-occupied homes that pay a fee (about $121 with a mortgage / $186 without a mortgage). Cite as: U.S. Census Bureau, ACS 2025 1-year, table B25143 — https://data.census.gov/table/ACSDT1Y2025.B25143

## $244/month — FCAR attribution is wrong; qualify it
$244 is NOT a Foundation for Community Association Research (FCAR) 2024 average. It is the mean (average) monthly fee in hoa.to's analysis of the Census American Housing Survey (AHS) 2023, pulled up by high condo fees; the median is much lower. Do not attribute $244 to FCAR.

Correct live wording:
"The median HOA/condo fee is $137/month (U.S. Census Bureau, ACS 2025, table B25143). The mean is higher, about $244/month in an analysis of Census AHS 2023 data, because expensive condo fees pull the average up — so the median is the better 'typical' figure."

Sources:
- U.S. Census Bureau ACS 2025 table B25143: https://data.census.gov/table/ACSDT1Y2025.B25143
- hoa.to average HOA fees statistics (AHS 2023 analysis): https://hoa.to/guides/average-hoa-fees-statistics
- FCAR Statistical Review (community association counts, not the $244 fee): https://foundation.caionline.org/publications/statistical-review/

## Deploy note
Live hoafeecalculator.com was CLI-deployed and its $137/$244 stats are not in this repo's main branch. Apply the wording above to the live source, then sync that source to this repo before any Git production deploy, to avoid design/AdSense regression.
