---
hide:
  - toc
---
# Interactive scientific portal

Explore the historical Cascade archive without MATLAB. The interactive tools run locally in your browser. They do not invoke any solver, alter the software or create new research results.

<div class="lb-hero" markdown="1">
<span class="eyebrow">Explore archived photoacoustic reconstructions</span>

## Examine the data, not just the figures.

Select a dimension, compare signed slices, rotate a 3D voxel view or interrogate the original error table.

[Open comparison](compare.md){ .md-button .md-button--primary } [Open 3D viewer](volume.md){ .md-button }

</div>

<div class="lb-grid" markdown="1">
<div markdown="1">
### Algorithm comparison
Examine any of the 15 archived methods against another method or the cell-averaged reference. Browse all 39 volume slices.

[Compare maps](compare.md)
</div>
<div markdown="1">
### Interactive benchmark
Filter, sort and plot the 30 clean score records; download the currently selected rows.

[Explore scores](benchmark.md)
</div>
<div markdown="1">
### Physics lab
Change absorption, incident fluence, Grüneisen coefficient and propagation parameters in an explicitly educational model.

[Experiment with parameters](physics.md)
</div>
</div>

![Archived Cascade maps](../assets/figures/cascade_maps.png)

*Original archived visualizations. The browser tools display stored values directly, with explicitly chosen display scales.*

## Data boundaries

The 32 preview arrays comprise 15 reconstructions and one reference per dimension. They were exported from the supplied Cascade MAT files in MATLAB column-major order. Float32 storage is used only for visualization; original table scores retain their source precision. No raw measurements or manuscript evidence archive are included.

!!! warning "Private author-review data"
    The portal now includes derived reconstruction arrays, not only figures. Even private source hosting requires care; do not publish these assets without permission. The existing GitHub Actions publication gate is preserved.
