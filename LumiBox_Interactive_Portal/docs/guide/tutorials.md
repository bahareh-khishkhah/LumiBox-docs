# Eight MATLAB tutorials

After installation, run each original script in MATLAB Editor. These snippets are read-only copies for documentation; execution is not supplied by the website.

## 1. Optical and acoustic fields

**Requirements:** MATLAB · `example01_fields.m`

Read optical absorption, fluence, initial pressure and RF in both dimensions. Compare field units and grid registration.

```matlab
% Step 1: inspect stored optical and acoustic fields (no external solvers).
s2=lumibox_example('fields',2);
s3=lumibox_example('fields',3);
```

![Archived example illustration](../assets/figures/fields2.png)

*Archived result or re-rendering; not a fresh RC5 run.*

## 2. Compare reconstruction presets

**Requirements:** MATLAB · `example02_methods.m`

Inspect all 15 maps per dimension and archived scores. The displayed maps have independent scales; consult the benchmark before comparing amplitudes.

```matlab
% Step 2: inspect all 15 stored reconstructions and scores in each dimension.
T2=lumibox_example('benchmark',2);
T3=lumibox_example('benchmark',3);
disp(T2)
```

![Archived example illustration](../assets/figures/cascade_maps.png)

*Archived result or re-rendering; not a fresh RC5 run.*

## 3. View a 3D volume

**Requirements:** MATLAB Desktop · `example03_volume.m`

Inspect central sections and positive isosurfaces. A 15% peak surface threshold is for visualization, not scoring.

```matlab
% Step 3: orthogonal data representation and positive 3D isosurfaces.
vol=lumibox_example('volume',3);
```

## 4. Direct fluence compensation

**Requirements:** MATLAB · `example04_fluence.m`

Compute absorption from ideal pressure and known fluence on the same registered optical grid. Mask low fluence and preserve sign.

```matlab
% Step 4: ideal pressure and known fluence demonstrate direct compensation.
Q2=lumibox_example('fluence',2);
Q3=lumibox_example('fluence',3);
```

![Archived example illustration](../assets/figures/fluence.png)

*Archived result or re-rendering; not a fresh RC5 run.*

## 5. Measured TROPUS sample

**Requirements:** MATLAB · `example05_measured.m`

Process the provided P.5.1 800 nm fixture. Compare disjoint 256 and 128 channel views. Reconstruction is uncalibrated; consistency is not truth accuracy.

```matlab
% Step 5: reconstruct the supplied 800 nm measured TROPUS phantom.
[pairs,summary,outputFolder]=lumibox_data('tropus',[],'example');
disp(summary)
```

![Archived example illustration](../assets/figures/tropus.png)

*Archived result or re-rendering; not a fresh RC5 run.*

## 6. Fresh paired Cascade simulation

**Requirements:** k-Wave + ValoMC · `example06_live.m`

Select trusted solver roots. Launch two optical draws and one acquisition per dimension, reconstruct 30 maps and preserve fresh outputs. Native RC5 execution pending.

```matlab
% Step 6: select trusted solver installations. Run one fresh pair.
kwRoot=uigetdir(pwd,'Select k-Wave root');
assert(ischar(kwRoot),'Cancelled');
vmRoot=uigetdir(pwd,'Select compiled ValoMC root');
assert(ischar(vmRoot),'Cancelled');
D=lumibox_dependencies(kwRoot,vmRoot);
B2=lumibox_example('live2d',2,kwRoot,vmRoot);
B3=lumibox_example('live3d',3,kwRoot,vmRoot);
lumibox('view',B2,B3);
```

## 7. Optical-only simulation

**Requirements:** ValoMC · `example07_optics.m`

Select a compiled ValoMC folder and solve the stored source geometry in 2D and 3D. This is not a fresh acoustic solve.

```matlab
% Step 7: optical-only calculation with the same Cascade source definition.
vmRoot=uigetdir(pwd,'Select compiled ValoMC root');
assert(ischar(vmRoot),'Cancelled');
O2=lumibox_example('optics',2,'',vmRoot);
O3=lumibox_example('optics',3,'',vmRoot);
```

## 8. Replay stored RF

**Requirements:** k-Wave · `example08_reconstruct.m`

Reconstruct both stored acquisitions from compatible raw input; no photons are launched. Preserve units and geometry.

```matlab
% Step 8: reconstruct the stored RF with k-Wave. No photons are launched.
kwRoot=uigetdir(pwd,'Select k-Wave root');
assert(ischar(kwRoot),'Cancelled');
R2=lumibox_demo('replay',2,kwRoot);
R3=lumibox_demo('replay',3,kwRoot);
disp(R2);disp(R3);
```
