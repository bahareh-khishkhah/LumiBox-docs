# Citation and provenance

The name combines Lumi from luminous and Box from PATBox. It extends the original PATBox toolbox.

LumiBox, version 1.0.0-rc.5, is the project name and candidate identifier. Software creators and the public record have not yet been confirmed. This private candidate has no assigned DOI. For reproducibility, record the version and archive checksum. Cite the public software record once available.

## Related work

- PATBox. [PATBox for reproducible benchmarking of photoacoustic reconstruction](https://doi.org/10.1038/s41598-026-80577-z). The earlier software supplied the planar catalogue and parts of the reconstruction implementation.
- ValoMC. [Monte Carlo light transport](https://doi.org/10.1364/OSAC.2.000957).
- k-Wave. [Simulation and reconstruction of acoustic wave fields](https://doi.org/10.1117/1.3360308).
- The UBP implementation draws on [Xu and Wang](https://doi.org/10.1103/PhysRevE.71.016706) and their [erratum](https://doi.org/10.1103/PhysRevE.75.059903).

The DOI of a related paper identifies that paper alone. Keep the eventual article DOI and the new software version DOI separate.

- Direct beamforming benchmark: https://doi.org/10.1364/BOE.611533
- Kalman virtual sensors: https://doi.org/10.1038/s41598-026-53324-7
- OpenQPAIData: https://doi.org/10.5281/zenodo.14044853
- Digital Twins: https://doi.org/10.5281/zenodo.15388429

## Source lineage



The source for the compatibility layer is the archived PATBox portable runtime. Original reconstruction authors include Parsa Shahidi and Bahareh Khishkhah. The upstream MIT notice and terms for the adapted sources are in [upstream MIT notice](../assets/LICENSE_PATBOX_MIT.txt). The authorship of the original sources is distinct from the modifications in LumiBox.

Adapted the 14 recon files and two helper functions into +patboxmc/+legacy. Preserved the registry order and the two iterative initializations from patListAlgorithms and getReconFunction. Replaced long file headers with source pointers. Updated internal function handles, added gridXY for meshgrid-equivalent axes, changed the function declaration cfmvdas to cfmv_das and corrected its console label. The k-Wave casts in time reversal and iterative simulation use CPU single instead of gpuArray-single. An unresolved QDAS initial-guess branch outside the approved registry was omitted. The legacy frontend fixes the mask and processing options for this experiment. This is a focused port of the formulas. The original graphical interface, configuration loader, acquisition options and publication-specific beamforming implementation are outside its scope.


---
Source: RC5 package documentation; adapted for this private website preview.
