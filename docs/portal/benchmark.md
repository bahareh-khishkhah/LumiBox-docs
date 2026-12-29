# Benchmark explorer

Explore the 30 original clean Cascade records (15 presets in each dimension). Error values are fractional metrics converted to percent for display. The chart encodes two distinct objectives; lower error is better for each, but a single scalar rank is not implied.

<div id="lb-benchmark" class="lb-interactive" data-archive="../../assets/portal-data/archive.json">
  <div class="lb-controls">
    <label>Dimension<select id="bm-dim"><option value="all">Both</option><option value="2">2D</option><option value="3">3D</option></select></label>
    <label>Filter method<input id="bm-filter" type="search" placeholder="e.g. UBP"></label>
    <label>Sort by<select id="bm-sort"><option value="heldRF">Held RF error (ascending)</option><option value="vesselFitNRMSE">Vessel fit error (ascending)</option><option value="pearson">Pearson (descending)</option><option value="method">Method name</option></select></label>
    <button id="bm-export" type="button">Export filtered CSV</button>
  </div>
  <p id="bm-status" class="lb-status" role="status"></p>
  <div class="lb-visual"><canvas id="bm-chart" width="840" height="480" aria-label="Scatter plot of held RF and vessel fit errors"></canvas><p class="lb-small"><span class="lb-dot teal"></span>2D &nbsp; <span class="lb-dot gold"></span>3D &nbsp; Hover points for values; see the accessible table below.</p></div>
  <div class="lb-table-wrap"><table class="lb-data-table"><thead><tr><th>Dim.</th><th>Method</th><th>Scale</th><th>Held RF (%)</th><th>Vessel fit (%)</th><th>Pearson</th></tr></thead><tbody id="bm-rows"></tbody></table></div>
</div>

Scores are read from the supplied `cascade_clean.csv` at source precision; the CSV export contains unrounded fractional errors with explicit headers. The vessel score uses reference-dependent image fitting; the held RF score uses a gain learned from input traces only. These metrics do not establish absolute pressure accuracy or clinical validity. [Static table and source](../research/benchmark.md).
