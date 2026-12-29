# Preset registry

All 15 choices per dimension completed in the MATLAB **RC1** record. These 30 outputs share two acquisitions. The unresolved state labels in coverage.csv belong to the original planning snapshot. Scale labels in the table below come from the executed clean-data record.

| ID | Preset | Planar backend | Volume backend | 2D scale | 3D scale |
|---|---|---|---|---|---|
| 1 | DAS | das | beamform3D | uncalibrated | uncalibrated |
| 2 | CF-DAS | cfdas | beamform3D | uncalibrated | uncalibrated |
| 3 | DMAS | dmas | beamform3D | uncalibrated | uncalibrated |
| 4 | DS-DMAS | ds_dmas | beamform3D | uncalibrated | uncalibrated |
| 5 | MV-DAS | mv_das | extend409 | uncalibrated | uncalibrated |
| 6 | VDAS | vdas | extend409 | uncalibrated | uncalibrated |
| 7 | SCF-DAS | scf_das | beamform3D | uncalibrated | uncalibrated |
| 8 | CFMV-DAS | cfmv_das | extend409 | uncalibrated | uncalibrated |
| 9 | FBP | fbp | extend409 | uncalibrated | uncalibrated |
| 10 | UBP | ubp | ubp | uncalibrated | Pa |
| 11 | DMAS-UBP | dmas_ubp | extend409 | uncalibrated | uncalibrated |
| 12 | VDAS-UBP | vdas_ubp | extend409 | uncalibrated | uncalibrated |
| 13 | TR | time_reversal | wave411 | Pa | Pa |
| 14 | ITERATIVE-DAS | iterative | iterative3D | uncalibrated | uncalibrated |
| 15 | ITERATIVE-TR | iterative | iterative3D | uncalibrated | uncalibrated |

Both iterative choices share an update framework. A matching preset label does not guarantee identical dimensional weighting. In 3D, UBP uses a five-point derivative and cuboid solid angles. VDAS-UBP uses a three-point derivative and a normalized sample variance. Its output is uncalibrated. The optional temporal experiment remains separate from the 15 choices. The clean acquisition does not contain three independent noise draws.


---
Source: RC5 package documentation; adapted for this private website preview.
