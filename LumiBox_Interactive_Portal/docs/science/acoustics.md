# Acoustic propagation

The forward solver uses homogeneous sound speed (1500 m/s), density (1000 kg/m³), lossless propagation and the initial pressure from the optical model. The receiver order is MATLAB linear mask order.

| Property | 2D | 3D |
|---|---:|---:|
| Inverse interior | 55 × 47 | 55 × 47 × 39 |
| Input receivers | 52 | 858 |
| Held-out receivers | 52 | 2568 |
| Time samples | 601 | 601 |

The inverse-grid pitch is 0.25 mm; time runs from zero through 20 µs at 30 MHz. Supply unfiltered signed pressure in Pa; the engine applies its FIR once.

```matlab
s = lumibox('example',2);
r = lumibox('reconstruct',2,s.raw,kwRoot);
```

The compatible RF record contains exactly `g`, `xyz_m`, `t_s`, and `rf_Pa`. Arbitrary scanner geometry is not supported. See [API](../reference/api.md) for the full contract.
