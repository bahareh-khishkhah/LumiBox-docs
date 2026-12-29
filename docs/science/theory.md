# Physical and mathematical model

## Optical-to-acoustic conversion

The ValoMC Monte Carlo kernel approximates radiative transfer. Under thermal and stress confinement,

$$H(\mathbf r)=\mu_a(\mathbf r)\Phi(\mathbf r),\qquad p_0(\mathbf r)=\Gamma H(\mathbf r).$$

| Symbol | Meaning | SI units |
|---|---|---|
| $\mu_a$ | Absorption coefficient | m⁻¹ |
| $\mu_s$ | Scattering coefficient | m⁻¹ |
| $\Phi$ | Optical fluence | J/m² |
| $H$ | Absorbed energy density | J/m³ |
| $\Gamma$ | Grüneisen coefficient | dimensionless |
| $p_0$ | Initial pressure | Pa |

The dimensional identity is J/m³ = Pa. The reference design uses $\Gamma=0.12$. Planar conversion uses equivalent thickness and volumetric conversion uses voxel volume. Conservative cell averaging transfers pressure to the inverse grid.

## Acoustic forward model

For homogeneous sound speed $c$,

$$\frac{\partial^2p}{\partial t^2}=c^2\nabla^2p,\quad p(\mathbf r,0)=p_0(\mathbf r),\quad \left.\frac{\partial p}{\partial t}\right|_{t=0}=0.$$

Cascade uses lossless propagation, $c=1500\,\mathrm{m/s}$ and density $1000\,\mathrm{kg/m^3}$. A 121-tap, 2.5 MHz FIR is applied by the engine; do not prefilter input twice.

## Evaluation and nonnegative gains

For predicted input trace vector $z$ and measured input $y$, with nonzero predicted norm,

$$\alpha_{RF}=\max\!\left(0,\frac{z^\mathsf T y}{z^\mathsf T z}\right).$$

The held residual uses the same fitted gain, without refitting:

$$e_{held}=\frac{\|\alpha_{RF}z_{held}-y_{held}\|_2}{\|y_{held}\|_2}.$$

A distinct image fit uses the known interior reference $x$ and estimate $\hat x$; the nonnegative scalar is obtained from the full image rather than the receiver channels. For vessel weights $w_i\ge0$,

$$e_{v}=\sqrt{\frac{\sum_i w_i(\alpha_{img}\hat x_i-x_i)^2}{\sum_i w_i x_i^2}}.$$

These expressions describe nonzero-denominator cases. The two fits evaluate different quantities and are not physical calibration. Fitting region can change rank order.

Direct compensation assumes known fluence and a registered pressure field. [See fluence compensation](fluence.md).

Source: RC5 THEORY.md, API.md and archived evaluation conventions.
