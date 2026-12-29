# Quick start

## 1. Prepare your local package

Extract the complete RC5 software archive (separate from this documentation site) in a new folder. Open the folder containing `VERSION` in MATLAB. The reference environment was R2025a on Apple silicon; native RC5 acceptance is pending.

```matlab
info = lumibox_install;
which lumibox -all
lumibox
```

## 2. Explore the stored examples

```matlab
s = lumibox('example',3);
M = lumibox('methods');
T = lumibox_example('benchmark',3);
```

Inspect the raw maps, units, optical field grid and image grid separately. Archived scores are retrospective, not fresh forward solves.

## 3. Choose your route

| Task | Requirements |
|---|---|
| Explore fields, stored maps and volume | MATLAB |
| Direct known-fluence compensation | MATLAB |
| Replay measured sample | MATLAB; acquisition-specific adapter |
| Replay compatible acoustic RF | k-Wave |
| Optical-only calculation | ValoMC |
| Fresh paired simulation | k-Wave and ValoMC |

[Installation](install.md) · [Eight tutorials](tutorials.md) · [API reference](../reference/api.md)

## 4. Obtain native acceptance evidence

```matlab
report = lumibox_release('check');
disp(report.status)
```

Retain the generated report ZIP. The expected successful status is `PASS_RC5_EXAMPLES_AND_EXPORTS`, **not yet observed for RC5**. This check is not a fresh optical/acoustic solve.
