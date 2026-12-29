# Computational architecture

The integrated workflow is implemented in MATLAB and uses ValoMC for optical transport and k-Wave for acoustic propagation and time reversal. The reference integrated geometry is Cascade.

![Schematic of the two independent evaluation routes in the LumiBox pipeline](../assets/architecture.png)

This diagram is a schematic of the documented protocol, not a numerical result. Inversion receives input traces only; reference and held receivers are reserved for evaluation. Stored and live modes have different evidence scopes.

| Stage | Quantity | Units |
|---|---|---|
| Optical transport | Fluence | J/m² |
| Absorption | Absorbed energy density | J/m³ |
| Thermoelastic source | Initial pressure | Pa |
| Acquisition | Receiver pressure | Pa |
| Inverse estimate | Preset output | Pa or uncalibrated |
| Evaluation | Relative error | Dimensionless |

[Optical physics](optics.md) · [Acoustic physics](acoustics.md) · [Reconstruction registry](methods.md).
