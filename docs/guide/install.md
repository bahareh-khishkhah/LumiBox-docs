# Install LumiBox

## Stored examples

1. Extract the entire release, including the private and engine directories. Keep earlier versions separate.
2. In MATLAB, change the Current Folder to the directory containing VERSION. Use a fresh session if you have already loaded a different solver build.
3. Run the commands below. The numeric check reads the two MAT files and verifies the optical-pressure identity and 60 stored error values. The second command prints the selected package path.

```matlab
info = lumibox_install;
which lumibox -all
lumibox
```

Use only the top directory on the MATLAB path. The package handles its own engine path. Do not run addpath(genpath(...)) or savepath. The installation is session-local. On failure the installer restores the old path. To remove it, switch to another folder and call rmpath(info.root). To remove the software completely, delete only the extracted copy you intend to retire.

## With k-Wave

Install the [k-Wave MATLAB toolbox](https://www.k-wave.org/download.php) separately. The reference uses version 1.4. Select the directory containing kWaveGrid.m, kspaceFirstOrder2D.m and kspaceFirstOrder3D.m. For a new machine use explicit paths. No optional C++ wave solver executable is required for this workflow.

```matlab
kwRoot = uigetdir(pwd,'Select the k-Wave root');
assert(ischar(kwRoot),'Selection cancelled');
R = lumibox_demo('replay',2,kwRoot);
```

This regenerates 15 planar maps using stored unfiltered RF. It does not launch photons.

## With ValoMC and k-Wave

Prepare a platform-compatible [ValoMC build](https://github.com/InverseLight/ValoMC) following the project's build instructions. Use the supported compiler for the installed MATLAB and architecture. Select a build folder containing ValoMC.m, its helpers, MC2Dmex, MC3Dmex and createBH3mex with the extension reported by mexext. No external binaries are shipped here.

```matlab
vmRoot = uigetdir(pwd,'Select the compiled ValoMC root');
assert(ischar(vmRoot),'Selection cancelled');
D = lumibox_dependencies(kwRoot,vmRoot);
disp(D.components)
```

This checks the resolution and digest of 13 files. A differing digest may reflect platform or build differences. An exact digest match cannot guarantee that a binary loads. If the solver installation is trusted and the roots are correct, the optional paired experiment is

```matlab
report = lumibox_release('live',kwRoot,vmRoot);
```

Supply explicit solver paths or use the trusted solver selection documented in RC5. Use MATLAB Desktop with the JVM for release checks and exports.

## Troubleshooting

| Symptom | Action |
|---|---|
| Unrecognized function | Change to the extracted root and run which lumibox_install -all. |
| Unexpected binding or shadowed file | Close previews and open a clean MATLAB session with one copy. Check the current directory too. |
| Missing solver or MEX | Inspect mexext, computer and D.components if available. Select the compiled folder instead of its parent. |
| Different file digest | Re-extract the same candidate to a fresh folder. Check Git line-ending settings and local edits. |
| RF validation error | Use the training rows in the original order, in Pa and at the recorded time samples. |
| UI controls missing from PDF | Use Window PNG to include the controls. Plots PDF contains the eight panels only. |
| Export failed after simulation | Reopen saved simulation fields as shown in REPRODUCE.md. Do not repeat the simulation for this problem alone. |

Scientific results were obtained on MATLAB R2025a MACA64. Other releases, architectures and operating systems have not been independently verified.


---
Source: RC5 package documentation; adapted for this private website preview.
