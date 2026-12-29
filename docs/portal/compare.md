# Compare reconstructed maps

Inspect signed archived values on the registered inverse grid (0.25 mm pitch). Each panel is independently normalized by default for morphology-only viewing. Shared Pa scaling is available only when **both** selected arrays are calibrated in Pa. No fitted gain is applied by this tool.

<div id="lb-compare" class="lb-interactive" data-archive="../../assets/portal-data/archive.json">
  <div class="lb-controls">
    <label>Dimension<select id="cmp-dim"><option value="2">2D</option><option value="3" selected>3D</option></select></label>
    <label>Left panel<select id="cmp-a"></select></label>
    <label>Right panel<select id="cmp-b"></select></label>
    <label>Display scaling<select id="cmp-scale"><option value="independent">Independent global |peak|</option><option value="shared">Shared Pa (calibrated only)</option></select></label>
    <label>Axial slice <output id="cmp-slice-label"></output><input id="cmp-slice" type="range" min="0" max="38" value="19"></label>
  </div>
  <p class="lb-status" id="cmp-status" role="status">Loading archived arrays…</p>
  <div class="lb-pair">
    <section class="lb-visual"><h3 id="cmp-title-a">Left</h3><canvas id="cmp-canvas-a" width="550" height="470" aria-label="Left reconstruction slice"></canvas><div class="lb-signed-key"></div><p id="cmp-range-a" class="lb-small"></p><p id="cmp-hover-a" class="lb-small">Move across the image to inspect a voxel.</p><div id="cmp-score-a" class="lb-metric"></div></section>
    <section class="lb-visual"><h3 id="cmp-title-b">Right</h3><canvas id="cmp-canvas-b" width="550" height="470" aria-label="Right reconstruction slice"></canvas><div class="lb-signed-key"></div><p id="cmp-range-b" class="lb-small"></p><p id="cmp-hover-b" class="lb-small">Move across the image to inspect a voxel.</p><div id="cmp-score-b" class="lb-metric"></div></section>
  </div>
</div>

The image axes are grid indices (x increases rightward; y increases downward); slice indexing is zero-based. Colors are diverging: blue = negative, dark = zero, amber = positive. The full-volume absolute peak, not each slice's peak, defines the independent color scale. The mouse readout uses the stored display value before color scaling. Reference scores are not defined. Held RF and vessel error are the **original archived** metrics, not recalculated from displayed pixels. [Method registry](../science/methods.md) · [Evaluation protocol](../science/theory.md).
