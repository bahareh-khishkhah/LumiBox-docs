# Troubleshooting

| Symptom | Action |
|---|---|
| Undefined lumibox | Extract all files and open folder containing VERSION. Run lumibox_install. |
| Another copy takes precedence | Start a clean MATLAB session; run which lumibox -all. |
| Missing solver/MEX | Stored data still work. Select the root containing kWaveGrid.m or ValoMC.m and platform-matched MEX. |
| macOS MEX cannot load | Check computer and mexext. Obtain a trusted native build using upstream instructions. Do not bypass OS security. |
| Solver hash differs | Review the dependency report. Identity and numerical comparison are separate. |
| Incompatible RF | Check geometry, channel order, sampling and units in API.md. |
| Busy simulation | Live solves are synchronous; monitor the MATLAB Command Window. |
| Export failed | Use Plots PDF for data panels and Window PNG for application controls. Check folder permissions. |
| Unexpected score | Retain signed arrays; check gain and units. Zero gain can produce 100% error. |
| Verification failed | Inspect report.json and failure.txt in the printed output folder. Retain the ZIP. Redact personal paths before sharing. |

No install command downloads binaries or changes external solver files.


---
Source: RC5 package documentation; adapted for this private website preview.
