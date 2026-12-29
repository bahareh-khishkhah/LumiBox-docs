# Validation and limitations

Evidence is separated by release, acquisition and computational environment.

| Check | Evidence status |
|---|---|
| RC1 historical native MATLAB paired run | 38 comparisons with zero relative differences; historical result |
| RC5 package manifest | 119 entries plus manifest, verified in prior audit |
| RC5 independent Python tests | 9 successful in prior audit |
| Archived maps and reference scores | 30 maps, 60 scores checked; prior audit |
| Direct compensation arithmetic | Relative errors approximately 9.12e-17 (2D), 9.32e-17 (3D); Python arithmetic only |
| RC5 native acceptance | Pending |
| RC5 fresh optical and acoustic solves | Pending |
| Renamed RC5 experimental adapter execution | Pending |

The prior independent archived score discrepancies were 6.23e-15 (2D) and 5.43e-13 (3D) in relative units. These values do not establish MATLAB callback or solver performance for the release candidate.

## Acceptance commands

```matlab
lumibox_install;
report = lumibox_release('check');
disp(report.status)
```

The successful expected status **PASS_RC5_EXAMPLES_AND_EXPORTS** is not recorded as an RC5 result. The check covers stored arrays, the dashboard, method callbacks, tests, exports and a measured phantom replay. For fresh solver regression:

```matlab
report = lumibox_release('live',kwRoot,vmRoot);
```

## Scope and caveats

- Fixed Cascade integrated geometry and prescribed acquisition contract; standalone rectangular optics is separate.
- No arbitrary scanner inverse workflow, general iterative absorption inversion, or automatic quantitative calibration.
- Gains are retrospective protocol-specific fits. View agreement and vessel-weighted error are not equivalently defined.
- A live repeat of one design tests repeatability, not generalization. No clinical validation, absolute measured pressure accuracy or independent 3D experimental validation is claimed.
- The manuscript evidence archive is separate. Rights and dataset terms are not resolved for the site or new software contributions.

Source: supplied RC5 audit, user guide, package and continuation notes. [Reproduce](reproduce.md) · [Rights](../reference/rights.md).
