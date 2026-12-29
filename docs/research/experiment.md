# Measurements and digital twins

TROPUS: https://doi.org/10.5281/zenodo.14044853 (OpenQPAIData, CC BY 4.0). The included P.5.1_800_ipasc.hdf5 input is measured data; archived comparison arrays and scores accompany it. Keep dataset attribution and terms with redistribution.

```matlab
[pairs,summary,folder] = lumibox_data('tropus',[],'example');
[pairs,summary,folder] = lumibox_data('tropus',pathToTropusRaw,'800');
[pairs,summary,folder] = lumibox_data('tropus',pathToTropusZip,'all');
```

The first uses the included sample, the second processes 30 phantoms at 800 nm, the third all 150 records. Acquisition-specific replays, not a general IPASC importer. Output is written to unique temporary folders.

Digital Twins: https://doi.org/10.5281/zenodo.15388429 (CC BY 4.0); associated paper https://doi.org/10.1121/10.0037188. Obtain data.zip and ipasc_file.hdf5 from the original record.

```matlab
outputZip = lumibox_data('twins',pathToDataZip,pathToDeviceHDF5);
```

The adapter calculates 800 nm comparisons, checks geometry and records calibration and test sets. Its pressure reference is simulated. Full inputs are not bundled. Native execution of the renamed adapters remains pending.

## Interpretation of archived research results

These study summaries are derived from the historical continuation documentation, not new RC5 adapter runs. The full analyses are separate from the bundled phantom.

- TROPUS: 30 physical phantom identifiers, five wavelengths, 150 records. At 800 nm, median whole-image disagreement for UBP increases from 48.07% (256 channels) to 73.46% (128 channels); VDAS-UBP increases from 23.82% to 43.53%. The comparisons use disjoint views from one acquisition, not independent measurements or pressure truth.
- Digital Twins: 15 matched calibration identifiers and 16 test identifiers at 800 nm; retain the CHECK_ID_COUNTS warning. The test subset differs from TROPUS, including an unmatched P.5.12 identifier; do not count the data as independent populations. At 128 channels, VDAS-UBP agreed more closely across views in 15 of 16, while UBP had lower simulated-reference error in 13 of 16. The two criteria disagree in 14 of 16. These are descriptive results with large residuals and a simulated reference, not calibrated measured pressure accuracy.
- No clinical assessment, absolute experimental pressure validation, or independent experimental 3D rank-reversal claim is established. Data rights and figure rights must be confirmed before this page is made public.

![Archived measured phantom replay](../assets/figures/tropus.png)

*Archived signed uncalibrated reconstruction fixture. Independent symmetric color scales. No native RC5 execution is claimed.*


---
Source: RC5 package documentation; adapted for this private website preview.
