# Optical transport

ValoMC approximates radiative transfer through Monte Carlo sampling. Optical material fields include absorption, scattering, anisotropy and refractive index. The fixed Cascade model averages two optical draws. The optical grid is 60 × 45 (2D) or 60 × 45 × 36 (3D), at 1/6 mm spacing. The optical-only adapter supports rectangular matched-index media.

![Archived planar optical fields](../assets/figures/fields2.png)

*Archived arrays re-rendered from the MATLAB example.*

```matlab
s = lumibox_example('fields',3);
size(s.phi_J_m2)
```

See the [custom rectangular medium example](../guide/user-guide.md#optical-fields-and-pressure) for required inputs. Fresh optical solves require ValoMC and native MEX files. This model does not simulate coherent carrier-phase control.
