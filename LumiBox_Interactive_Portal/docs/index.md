---
hide:
  - toc
  - navigation
---
<div class="lb-hero" markdown="1">
<span class="eyebrow">Photoacoustic research software · MATLAB</span>

# From photons to images.

LumiBox links Monte Carlo light transport, acoustic propagation and photoacoustic image reconstruction in two and three dimensions. Explore archived fields, compare reconstructions and repeat the fixed Cascade workflow with external solvers.

[Get started](guide/start.md){ .md-button .md-button--primary } [Interactive portal](portal/index.md){ .md-button } [Explore results](research/gallery.md){ .md-button }

<div class="lb-stat">
<div><strong>2D / 3D</strong><span>Integrated workflow</span></div>
<div><strong>15</strong><span>Presets per dimension</span></div>
<div><strong>8</strong><span>MATLAB tutorials</span></div>
</div>
</div>

<figure class="lb-figure" markdown="1">
![Archived optical, acoustic and reconstruction fields in both dimensions](assets/figures/cascade.png)
<figcaption>Actual archived Cascade fields and receiver histories from the historical MATLAB run; not a screenshot or a fresh RC5 experiment. Private review figure.</figcaption>
</figure>

## Explore the framework

[Compare archived maps](portal/compare.md) · [Rotate a 3D volume](portal/volume.md) · [Explore benchmark data](portal/benchmark.md) · [Physics lab](portal/physics.md)

<div class="lb-grid" markdown="1">
<div markdown="1">
### Simulate
Optical fluence, initial pressure and acoustic traces with ValoMC and k-Wave.

[Physics & architecture](science/architecture.md)
</div>
<div markdown="1">
### Reconstruct
Fifteen preset configurations, with separate scale conventions and evaluation.

[Method registry](science/methods.md)
</div>
<div markdown="1">
### Reproduce
Stored-example checks, solver regression and measurement replays.

[Validation & scope](research/validation.md)
</div>
</div>

## Start in MATLAB

```matlab
lumibox_install
lumibox
```

Stored examples require no external solvers. Fresh integrated computation uses the fixed Cascade geometry and trusted k-Wave and ValoMC installations.

!!! warning "Release candidate, not public release"
    RC5 has archived numerical and packaging evidence; native RC5 MATLAB acceptance and public distribution permissions are pending. No clinical validity is established. [Read the release conditions](reference/rights.md).

LumiBox combines *Lumi* from luminous and *Box* from PATBox. [Citation and lineage](reference/citation.md).
