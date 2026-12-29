# Functions and measurement conventions

Start with lumibox_install from the package root. Start the workspace with lumibox alone. Open Explore Cascade 2D + 3D. Choose Plots PDF for a plot-only PDF or Window PNG to capture controls. The first view shows planar ITERATIVE-DAS and volumetric UBP. Each reconstruction is labelled with its own units. The initial pair is illustrative.

| Call | Output |
|---|---|
| lumibox('methods') | 15 identifiers, names and scale labels |
| lumibox('check') | Maximum score discrepancies for the stored examples |
| lumibox('example',d) | Readout, references, optical fields, raw interior images and recomputed archived scores |
| lumibox('demo',id) | Interactive viewer with the specified preset in both dimensions |
| lumibox('plot',id) | Ordinary MATLAB figure without UI buttons |
| lumibox('view',b2,b3) | Viewer for two supplied simulation results without archival scores |
| lumibox('reconstruct',d,s.raw,kwRoot) | All 15 maps from a compatible raw measurement |
| lumibox('simulate',d,kwRoot,vmRoot) | Two optical draws, one acoustic acquisition and 15 maps |
| lumibox_dependencies(kwRoot,vmRoot) | Root paths and 13 solver fingerprints |
| lumibox_release('check') | Integrity check, stored measurements, selector and exports |
| lumibox_release('live',kwRoot,vmRoot) | Paired simulations, comparisons and exports |

## Measurement contract

Use d equal to 2 or 3 and id from 1 to 15. Positions, fields and sampling times follow SI units. Inversion accepts a scalar struct containing exactly g, xyz_m, t_s and rf_Pa. Rows refer to the stored positions in MATLAB mask order. Times increase from zero through 20 microseconds in 601 steps including both endpoints. Supply signed chronological pressure in Pa. Reference fields and withheld traces are not valid reconstruction inputs.

| Property | 2D | 3D |
|---|---|---|
| Optical array at 1/6 mm spacing | 60 × 45 | 60 × 45 × 36 |
| Physical normalization | 5 mm equivalent thickness | Actual voxel volume |
| Inverse interior at 0.25 mm | 55 × 47 | 55 × 47 × 39 |
| Input traces | 52 | 858 |
| Withheld traces | 52 | 2568 |
| X rows × columns | 2585 × 15 | 100815 × 15 |

In example s, mu_a_m_inv is absorption in inverse metres, phi_J_m2 is fluence in J per square metre and p0_Pa is 0.12 times their product in Pa. s.truth contains cell averages on the inverse grid. Column k of s.X reshapes to s.shape in MATLAB order. Locations for axis j are s.imageOrigin_m(j) + (0:s.shape(j)-1)*s.imagePitch_m. s.scores stores fractional RF and vessel errors. Multiply by 100 for percentages. The fields returned by simulate use the names mu_a, phi, p0 and reconstruction.X.

## Use the same entry point without a viewer

```matlab
lumibox('methods')
report = lumibox('check')
s = lumibox('example',3);
imageUBP = reshape(s.X(:,10),s.shape);
heldRFpercent = 100*s.scores(:,1);
vesselPercent = 100*s.scores(:,2);
```

The score columns describe withheld RF error and vessel-weighted shape error. Lower values indicate closer agreement. RF gain uses the input channels only. Its error is recomputed from archived channel statistics. The separate nonnegative image fit uses the full interior target for evaluation. Vessel weights enter only the regional error. Neither fit provides physical calibration. The check does not rerun a solver. The example contains evaluation data, while s.raw contains only the four inputs allowed for reconstruction.

## Optional computation

Use absolute paths to existing dependencies. Set kwRoot to the k-Wave 1.4 folder containing kWaveGrid and the first-order solvers. For fresh optical simulations, set vmRoot to a separate ValoMC build containing MATLAB helpers and platform-matched MC2Dmex, MC3Dmex and createBH3mex. These dependencies are not distributed here. Open only this package root. Avoid recursive path additions and conflicting source trees.

```matlab
r = lumibox('reconstruct',3,s.raw,kwRoot);
b = lumibox('simulate',2,kwRoot,vmRoot);
vol = lumibox('simulate',3,kwRoot,vmRoot);
f = lumibox('view',b,vol);
```

Reconstruct returns 15 columns in r.X. Simulate generates two optical draws, a fresh forward acquisition and all 15 reconstructions in b.reconstruction.X or vol.reconstruction.X. These operations can be computationally expensive. They do not perform the separate full prediction and scoring protocol. The launcher restores the search path on return.

Only the fixed Cascade geometry is supported. The receiver order is MATLAB linear mask order, with 52 planar or 858 volumetric input channels and 601 chronological samples at 30 MHz. Use unfiltered pressure in Pa. The engine applies the 121-tap, 2.5 MHz FIR once. Sound speed is 1500 m/s and density is 1000 kg/m³. The inverse interior is 55 × 47 or 55 × 47 × 39 at 0.25 mm. For a record with the same model and receiver geometry, replace only s.raw.rf_Pa and retain the original ordering. Arbitrary acquisitions and clinical use are outside this candidate.

## Experimental comparison

```matlab
x = lumibox('experimental',3,s.raw);
```

This optional call computes matched original and temporally processed maps for IDs 1, 2, 5, 6, 7, 8 and 9. Each matrix has seven columns in x.names order, in uncalibrated units. The operation does not alter the 15 preset definitions. It uses no new light or acoustic acquisition. The clean input alone cannot reproduce the three noise draws in docs/temporal_percent.csv. Rows 1–7 of that table describe temporal variants, followed by the two original comparators. The mean and range refer to the three 10 dB draws. A technical pass does not establish a preferable default.


## Additional public commands

- lumibox_example(task,d,kwRoot,vmRoot): tutorials in USER_GUIDE.md.
- lumibox_optics(cfg,vmRoot): standalone ValoMC adapter.
- [mu,valid]=lumibox_fluence(p,phi,gamma,minFraction): direct compensation on a shared grid.
- lumibox_data(dataset,...): replay for tropus or twins.


---
Source: RC5 package documentation; adapted for this private website preview.
