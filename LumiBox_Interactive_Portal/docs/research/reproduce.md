# Reproducing the release checks

The 23 December 2026 RC1 run used the same 42 MATLAB engine files and both MAT examples that ship here. It produced two acquisitions, 30 maps and zero relative differences in 38 comparisons on MATLAB R2025a MACA64. The 13 recorded driver files matched. No held prediction was recomputed by the release runner. The current release has a different manifest and public launcher. A historical RC1 result cannot stand in for a live RC5 test.

## Fast checks

```matlab
info = lumibox_install;
results = runtests('tests');
assert(all([results.Passed]))
report = lumibox_release('check');
disp(report.status)
```

The desktop check constructs the dashboard, selects all 15 options, verifies the two export formats, runs the MATLAB unit tests and reconstructs the included measured phantom. It requires no solver. The MATLAB unit tests cover retrieval, path restoration, score rankings, peak amplitudes, channel reordering and rejection of labels in the inversion input.

## Live checks

```matlab
report = lumibox_release('live',kwRoot,vmRoot);
```

See [Installation](../guide/install.md) for selecting trusted solver roots. The optional paired run solves exactly one fresh record per dimension. Keep the returned archive, the candidate identifier and its file digest together. The checker restores the previous MATLAB folder, path and random state. Earlier loaded classes and binaries may remain in memory.

## What the run delivers

The summary prints a ZIP path. The run writes to a unique subfolder of the system temporary directory. Retain the ZIP before cleaning temporary files. No files are uploaded or published by the program.

| Item | Purpose |
|---|---|
| report.json and report.mat | Status, completed work, environment, timings and comparisons |
| package.csv and presets.csv | Input digests and the 15 preset names and units |
| plots.pdf and window.png | Plots alone and the application window, using the selected data source |
| engines.csv | Live-run dependency identities |
| simulation_2D.mat and simulation_3D.mat | Supplied outputs in variable b, including fields, raw RF, channel order, reference and 15 reconstructed maps. Duplicate and internal iteration histories are omitted. |
| agreement_2D.csv and agreement_3D.csv | Raw map differences relative to the saved reference |
| failure.txt | Diagnostic and stack if the run stopped. Check local paths before sharing. |

Live data are saved after each dimension. If the display or export fails, open the available results without repeating the forward run.

```matlab
u = load(fullfile(report.output,'simulation_2D.mat'),'b');
v = load(fullfile(report.output,'simulation_3D.mat'),'b');
f = lumibox('view',u.b,v.b);
```

The viewer explicitly labels supplied results. Only stored examples have archived RF and vessel scores. Supplied results show their own fields and units. The interactive check selects all 15 choices and compares the displayed reconstruction arrays to the selected maps, then restores the initial pair for export. File signatures and image variation are checked. Inspect the PDF and PNG for readability.

## Reading status and numerical comparisons

| Status | Interpretation |
|---|---|
| PASS_RC5_EXAMPLES_AND_EXPORTS | Archive and interface checks passed. No fresh optical or acoustic forward solve. |
| PASS_RC5_LIVE_PAIR | Both simulations, 30 maps, output checks and numerical comparison passed with the expected 13 solver files. Check platform and MATLAB version separately. |
| RC5_MATCH_WITH_DIFFERENT_SOLVERS | Numerical checks passed with different solver files. Review the environment. |
| REVIEW_RC5_NUMERICAL_DIFFERENCE | Inspect the field and map gaps against the reference. |
| REVIEW_REQUIRED | Work stopped at the stage indicated in report.json. Partial output is preserved. |

Each numerical gap is the Euclidean norm of the difference divided by the reference norm. The 4.12C1 relative tolerance of 1e-5 is applied separately to mean fluence, pressure, the acoustic-grid reference, input RF and all 15 raw maps per dimension. The acceptance criterion tests repeatability on one simulated geometry. It cannot establish performance on new anatomy. No sign correction, normalization or fitted gain enters the raw comparisons. The check uses fixed optical seeds. Differences between builds can affect results. No threshold is tuned from a candidate run.

Optional independent inspection uses Python 3, NumPy and SciPy. The first command can also run without MATLAB. Run these from the extracted package folder, with the actual output ZIP path in the second command.

```bash
python3 tools/check_release.py
python3 tools/check_release.py /path/to/result.zip
```

The second command inspects reported status, file identity and the saved numeric arrays. It cannot prove that a new solver invocation took place, certify the visual layout or establish clinical validity.



Install Python dependencies from tools/requirements.txt in a separate Python 3.12 environment if desired. The GitHub workflow also runs the following suite without any external solver.

```bash
python -m unittest discover -s tests -p 'test_*.py'
```

See rc1_inputs.csv for the frozen engine and example digests. The SHA-256 of that list is checked independently by the tests. The manifest covers the shipped files, excluding the manifest itself. No check here establishes independent anatomical performance.

## Article V29 evidence map

| Article result | Reproduction route |
|---|---|
| Figures 1–2 and Supplement S5 | Geometry and fields from examples, docs/cascade.pdf; layout differs from manuscript |
| Figures 8–10 | Stored examples, benchmark tutorial, docs/cascade_clean.csv and cascade_maps.pdf; live pair for repeatability |
| Figures 3–7, 11–15 and sensitivity/absorption experiments | Separate article evidence including Plexus21, noise, and iterative absorption; original research scripts required |
| Figure 16 and Table S12 | TROPUS adapter; original 150 records required for full replay |
| Figure 17 and Table S13 | InVision adapter; original data and device geometry required |

The article evidence and manuscript archives are separate from the runtime and this site. A curated public reproduction bundle and rights clearance remain to be completed.


---
Source: RC5 package documentation; adapted for this private website preview.
