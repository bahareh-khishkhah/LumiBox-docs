# Cascade benchmark

Historical clean Cascade archive: 15 preset configurations per dimension, 30 maps total, two acquisitions. Lower is better for both residual metrics, but they measure different properties. Scores below are extracted directly from RC5 `cascade_clean.csv`, multiplying fractional values by 100 and rounding to two decimals.

| Dimension | Method | Withheld RF error (%) | Vessel fitted error (%) | Scale |
|---|---|---:|---:|---|
| 2D | DAS | 49.65 | 27.76 | uncalibrated |
| 2D | CF-DAS | 42.98 | 38.77 | uncalibrated |
| 2D | DMAS | 54.00 | 45.08 | uncalibrated |
| 2D | DS-DMAS | 48.32 | 40.68 | uncalibrated |
| 2D | MV-DAS | 45.59 | 27.25 | uncalibrated |
| 2D | VDAS | 38.74 | 36.93 | uncalibrated |
| 2D | SCF-DAS | 73.76 | 71.05 | uncalibrated |
| 2D | CFMV-DAS | 47.95 | 45.54 | uncalibrated |
| 2D | FBP | 71.84 | 49.32 | uncalibrated |
| 2D | UBP | 62.31 | 45.59 | uncalibrated |
| 2D | DMAS-UBP | 42.14 | 35.97 | uncalibrated |
| 2D | VDAS-UBP | 52.29 | 47.91 | uncalibrated |
| 2D | TR | 40.48 | 19.37 | Pa |
| 2D | ITERATIVE-DAS | 8.65 | 9.65 | uncalibrated |
| 2D | ITERATIVE-TR | 14.24 | 14.47 | uncalibrated |
| 3D | DAS | 100.00 | 100.00 | uncalibrated |
| 3D | CF-DAS | 100.00 | 100.00 | uncalibrated |
| 3D | DMAS | 97.51 | 98.66 | uncalibrated |
| 3D | DS-DMAS | 99.03 | 99.59 | uncalibrated |
| 3D | MV-DAS | 100.00 | 100.00 | uncalibrated |
| 3D | VDAS | 100.00 | 100.00 | uncalibrated |
| 3D | SCF-DAS | 100.00 | 100.00 | uncalibrated |
| 3D | CFMV-DAS | 100.00 | 100.00 | uncalibrated |
| 3D | FBP | 100.00 | 100.00 | uncalibrated |
| 3D | UBP | 48.10 | 20.50 | Pa |
| 3D | DMAS-UBP | 98.71 | 99.70 | uncalibrated |
| 3D | VDAS-UBP | 42.65 | 32.67 | uncalibrated |
| 3D | TR | 75.51 | 68.90 | Pa |
| 3D | ITERATIVE-DAS | 99.99 | 99.99 | uncalibrated |
| 3D | ITERATIVE-TR | 56.98 | 42.32 | uncalibrated |

[Source CSV (private review)](../assets/cascade_clean.csv) · [All map panels](../assets/cascade_maps.pdf)

The lowest planar errors for both metrics occur with ITERATIVE-DAS. In 3D, VDAS-UBP has the lowest held RF residual (42.65%), while UBP has the lowest fitted vessel residual (20.50%). This is a disagreement between evaluation criteria; no method is universally best. Only TR in both dimensions and UBP in 3D have assigned pressure scales for this benchmark. The image fit requires reference truth; it is not calibration. The two iterative choices share a framework.

Noise experiments are separate from clean results; repeated noise draws are not independent anatomical objects. [Theory](../science/theory.md) · [Validation](validation.md).
