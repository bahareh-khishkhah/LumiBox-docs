# Physics and parameter lab

This educational calculator demonstrates an idealized **homogeneous, non-scattering exponential fluence model**, initial pressure and acoustic time of flight. It is not a ValoMC or k-Wave run, nor an approximation validated for the Cascade geometry. Parameter changes do not modify, simulate or score the archived reconstructions.

$$\Phi(z)=\Phi_0e^{-\mu_a z},\qquad p_0(z)=\Gamma\mu_a\Phi(z),\qquad t=d/c.$$

<div id="lb-physics" class="lb-interactive">
 <div class="lb-controls">
  <label>Absorption μₐ (m⁻¹) <output id="ph-mu-out"></output><input id="ph-mu" type="range" min="1" max="500" value="100"></label>
  <label>Incident fluence Φ₀ (J/m²) <output id="ph-phi-out"></output><input id="ph-phi" type="range" min="1" max="200" value="50"></label>
  <label>Grüneisen Γ <output id="ph-gamma-out"></output><input id="ph-gamma" type="range" min="0.01" max="0.5" step="0.01" value="0.12"></label>
  <label>Depth z (mm) <output id="ph-depth-out"></output><input id="ph-depth" type="range" min="0" max="30" step="0.5" value="10"></label>
  <label>Acoustic distance d (mm) <output id="ph-distance-out"></output><input id="ph-distance" type="range" min="1" max="60" value="20"></label>
  <label>Sound speed c (m/s) <output id="ph-speed-out"></output><input id="ph-speed" type="range" min="1400" max="1700" value="1500"></label>
  <button id="ph-reset" type="button">Reset teaching example</button>
 </div>
 <div class="lb-physics-results" aria-live="polite"><div><span>Local fluence</span><strong id="ph-local"></strong><small>J/m²</small></div><div><span>Initial pressure</span><strong id="ph-pressure"></strong><small>Pa</small></div><div><span>Travel time</span><strong id="ph-time"></strong><small>µs</small></div></div>
 <div class="lb-visual"><canvas id="ph-chart" width="840" height="420" aria-label="Educational pressure and fluence profiles normalized to surface levels"></canvas><p class="lb-small">Normalized fluence and pressure coincide in this model because Γ and μₐ are constant. The depth marker indicates the selected position.</p></div>
 <p class="lb-status" id="ph-equation"></p>
</div>

Try increasing μₐ: absorption raises the surface pressure, but stronger attenuation can lower the pressure at depth. Change sound speed to see the time-of-flight effect. The model assumes thermal and stress confinement and excludes scattering, boundaries, detector response, and inversion. See the [physical model](../science/theory.md) for the actual project scope.
