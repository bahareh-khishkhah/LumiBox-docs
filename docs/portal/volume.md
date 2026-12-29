# Interactive 3D voxel viewer

Rotate the actual archived 3D reconstructed or reference volume. This is a thresholded, depth-sorted point representation of voxel centers, not an isosurface or a new inverse solution.

<div id="lb-volume" class="lb-interactive" data-archive="../../assets/portal-data/archive.json">
  <div class="lb-controls">
    <label>Field<select id="vol-field"></select></label>
    <label>Sign<select id="vol-sign"><option value="abs">Both signs</option><option value="positive">Positive only</option><option value="negative">Negative only</option></select></label>
    <label>Threshold <output id="vol-threshold-label"></output><input id="vol-threshold" type="range" min="1" max="95" value="20"></label>
    <label>Azimuth <output id="vol-yaw-label"></output><input id="vol-yaw" type="range" min="-180" max="180" value="35"></label>
    <label>Elevation <output id="vol-pitch-label"></output><input id="vol-pitch" type="range" min="-85" max="85" value="25"></label>
    <label>Zoom <output id="vol-zoom-label"></output><input id="vol-zoom" type="range" min="65" max="150" value="100"></label>
    <button id="vol-reset" type="button">Reset view</button>
  </div>
  <p id="vol-status" class="lb-status" role="status">Loading 3D data…</p>
  <div class="lb-visual lb-volume-box">
    <canvas id="vol-canvas" width="920" height="600" aria-label="Rotatable thresholded voxel representation"></canvas>
    <div class="lb-signed-key"></div>
    <p class="lb-small">Drag to rotate, or use the accessible azimuth and elevation sliders. Blue: negative. Amber: positive. The box follows x/y/z grid axes.</p>
  </div>
</div>

Threshold is a percentage of the selected volume's maximum absolute raw value. All voxels are scanned against this cutoff. To maintain responsiveness, if more than 25,000 voxels qualify, a deterministic stride samples them for display; both qualifying and rendered counts are shown. No smoothing, interpolation, fitting or absolute-pressure inference is performed. Values retain the archived sign and method-specific units.
