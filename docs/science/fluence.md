# Direct fluence compensation

Given ideal initial pressure, known fluence and a dimensionless Grüneisen parameter on the same registered grid,

$$\widehat{\mu}_a=\frac{p_0}{\Gamma\Phi}.$$

Use only positive fluence at or above the chosen relative threshold. Invalid cells return NaN, and pressure sign is preserved.

```matlab
s = lumibox('example',2);
[mu,valid] = lumibox_fluence(s.p0_Pa,s.phi_J_m2,0.12,0.01);
```

![Arithmetic check with archived fields](../assets/figures/fluence.png)

*Python re-rendering of direct arithmetic using archived ideal pressure and fluence. Not a new reconstruction.*

!!! warning "Known-fluence demonstration"
    This is not general quantitative inversion from measurements. The article's damped iterative absorption studies are separate. Physical pressure calibration and accurate fluence assumptions are required.
