# Illustrated user guide

[Open the supplied six-page PDF](../assets/LumiBox_UserGuide_rc5.pdf){ .md-button }

The PDF contains archived figures and Python re-renderings, not screenshots of the new MATLAB interface. Private review copy; not cleared for public redistribution.

## First session

Extract the archive, set MATLAB Current Folder to the folder containing VERSION, and run lumibox_install; lumibox. The installer changes the session path only. The dashboard has two solver folder selectors, a dimension selector and task buttons. Stored tasks require no external solvers. Live operations block MATLAB while they compute. Preserve fresh output from the printed temporary folder.

## Tutorial sequence

| Script in examples/tutorials | Task | Dependencies |
|---|---|---|
| example01_fields.m | 2D and 3D optical fields, pressure and input RF | MATLAB |
| example02_methods.m | Galleries of 15 maps per dimension and archived errors | MATLAB |
| example03_volume.m | Central slice and 3D surfaces | MATLAB desktop |
| example04_fluence.m | Direct compensation with ideal pressure and known fluence | MATLAB |
| example05_measured.m | Reconstruct measured TROPUS sample | MATLAB |
| example06_live.m | Two fresh integrated acquisitions and 30 reconstructions | k-Wave, ValoMC |
| example07_optics.m | One optical Monte Carlo draw per dimension | ValoMC |
| example08_reconstruct.m | Reconstruct stored RF in both dimensions | k-Wave |

After installation, open a script in MATLAB Editor and press Run. Figures show raw fields, independent color scales where marked, and central slices of volumes. The 3D surfaces use 15% of each field's positive peak for qualitative viewing only.

## Optical fields and pressure

```matlab
s = lumibox_example('fields',3);
size(s.phi_J_m2)
size(s.raw.rf_Pa)
```

The optical grid has 60 x 45 x 36 cells at 1/6 mm in 3D (60 x 45 in 2D). Each cell stores absorption in inverse metres, fluence in joules per square metre and initial pressure in pascals. The optical source relation is p0 = Gamma * mu_a * Phi; Gamma is 0.12. The acoustic grid is padded and the inverse interior differs from the optical grid. Do not divide inverse-grid maps by optical-grid maps without registration.

For a standalone optical solve with your own rectangular medium, set vmRoot to a compiled ValoMC directory:

```matlab
cfg = struct('dimension',2,'gridSize',[40 30],'spacing_m',2e-4, ...
    'mu_a_m_inv',20,'mu_s_m_inv',1000,'g',0.9,'n',1, ...
    'gamma',0.12,'pulseEnergy_J',1e-3,'photonCount',100000, ...
    'seed',42,'sourceType','cosinic','thickness_m',0.005);
O = lumibox_optics(cfg,vmRoot);
imagesc(O.fluence_J_m2.'); axis image; colorbar
```

For 3D change dimension to 3, gridSize to three integers, remove thickness_m, and supply scalar or correctly shaped material maps. Positive absorption and scattering, matched index n=1, full y-min illumination, direct or cosinic source and a CW transport kernel are supported. The pulse energy scales deposition. Coherent optical phase control is outside scope. The custom settings above have not been executed during this audit.

## Acoustic reconstruction

```matlab
s = lumibox('example',3);
M = lumibox('methods');
id = find(strcmp(M.Preset,'UBP'));
volume = reshape(s.X(:,id),s.shape);
r = lumibox('reconstruct',3,s.raw,kwRoot);
```

The input record holds g, xyz_m, t_s and rf_Pa only. Reference quantities never enter reconstruction. The live mode uses the original optical pair of seeds and k-Wave CPU solver. Results include 15 columns in reconstruction.X. Copy fresh output from the temporary folder into your research directory.

## Quantitative compensation

```matlab
s = lumibox('example',2);
[mu,valid] = lumibox_fluence(s.p0_Pa,s.phi_J_m2,0.12,0.01);
```

Only where fluence is positive and at least 1% of its maximum is an absorption estimate returned; elsewhere mu is NaN. A signed pressure estimate may yield negative absorption. The function does not silently clip or normalize. This demonstration uses known pressure and known fluence on the same grid. It verifies arithmetic. The article's damped iterative optical inversion used additional archived research scripts and is not exposed as an arbitrary-data workflow here.

## Measured data

```matlab
[pairs,summary,outputFolder] = lumibox_data('tropus',[],'example');
```

The bundled IPASC HDF5 file contains measured traces at 800 nm for P.5.1. The adapter checks sample rate, wavelength, detector positions and pulse energy, then calculates UBP and variance-weighted UBP for disjoint views. It verifies reference maps and scores against archived calculations. The images are uncalibrated. Agreement measures consistency. See studies/README.md for full data and Digital Twins.

## Save and interpret

Use the paired viewer's Plots PDF or Window PNG buttons. Preserve underlying arrays, units, geometry, version, solver digests and gain convention. Archived scores are available only for stored results. See REPRODUCE.md for acceptance and article evidence.


---
Source: RC5 package documentation; adapted for this private website preview.
