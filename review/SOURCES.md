# Source and rights inventory (private review)

Source hashes computed during website preparation. All source inputs remain unmodified. Private audit and continuation documents are not included in the website or ZIP.

| Source | SHA-256 |
|---|---|
| RC5 software archive | `0dc0cfa6a3187ff9fb7aea1318ce8e0f1c9c01c4e65694c20a71df67733f9fab` |
| RC5 private audit | `0ed88fa55ac1f612b62ca4caf57dde236aee1f769c31d393a8e787c0d6e5d7ff` |
| RC5 private continuation | `4a390fb0c24870321dcec633a0df2aa2ebd7dfa92af761611f8f0bd2dd22300f` |
| RC5 supplied guide | `058ee5cee55da322a0d8560bd817e912169c61d20afdc280b39187d09b6d1def` |

## Website assets

| Delivered asset | Source | SHA-256 | Rights status |
|---|---|---|---|
| docs/assets/figures/cascade.png | RC5 docs/gallery/cascade.png | `63b88fee221e16159b90685239fda6b1e09844036d768789f0509a954b110f8d` | Private preview; explicit clearance needed |
| docs/assets/figures/cascade_maps.png | RC5 docs/gallery/cascade_maps.png | `4b14f5abb550981290b35591d620a9099b772749d0a1e59ef64e8d750a7ccb16` | Private preview; explicit clearance needed |
| docs/assets/figures/cascade_noise.png | RC5 docs/gallery/cascade_noise.png | `109d9ee6687786962a53a18ef7f9406676836bf78ab96193a8ab29d8a860e04b` | Private preview; explicit clearance needed |
| docs/assets/figures/fields2.png | RC5 docs/gallery/fields2.png | `bc36268f34e87a3f1dbf1e32c9efe21b78f9ff7d9d4635bcb08e236020db06d6` | Private preview; explicit clearance needed |
| docs/assets/figures/fields3.png | RC5 docs/gallery/fields3.png | `34a9f5032e0d8c044c4a9e3fa722c93f6ae96f16f18b53215f154b6630c495bd` | Private preview; explicit clearance needed |
| docs/assets/figures/fluence.png | RC5 docs/gallery/fluence.png | `1c0751135c8b262405cb9ff1cb0135f10c6f8cbb5c4b6979d264361b3ff86ebe` | Private preview; explicit clearance needed |
| docs/assets/figures/tropus.png | RC5 docs/gallery/tropus.png | `db6c0a9f9a8b5c5916ec9dd61838d7f321de0840cb989ff08b456acf0fb77e11` | Private preview; explicit clearance needed |
| docs/assets/LumiBox_UserGuide_rc5.pdf | Supplied separate PDF | `058ee5cee55da322a0d8560bd817e912169c61d20afdc280b39187d09b6d1def` | Private preview; explicit clearance needed |
| docs/assets/cascade.pdf | RC5 docs/cascade.pdf | `4cba478d30b13f47c7b1f575d131bb2d5f5214226dcfe73f135b9833ab926812` | Private preview; explicit clearance needed |
| docs/assets/cascade_maps.pdf | RC5 docs/cascade_maps.pdf | `150188760484f3a8836e55b12efc93b3632942b4faf6243e709106d536260259` | Private preview; explicit clearance needed |
| docs/assets/cascade_noise.pdf | RC5 docs/cascade_noise.pdf | `327312d75b1a30cfd4aedd9f43ce60a657fb0c7f56acbf70088774b8f4a78201` | Private preview; explicit clearance needed |
| docs/assets/cascade_clean.csv | RC5 docs/cascade_clean.csv | `ba60e3e8848ed807e7e5957c80d6b6a628023fe8afd6e6bad6e0cf0da7e0a3b0` | Private preview; explicit clearance needed |

Logo and architecture diagram are newly created for the website, not scientific data. MathJax 3.2.2 is vendored from its npm package with LICENSE. Material and MkDocs are installed via the declared dependencies. PATBox MIT notice is retained, and its terms are not extended to original LumiBox contributions. TROPUS and Digital Twins source records are cited in the experimental studies page; data CC BY 4.0 does not automatically clear derived figure rights. No raw acquisition, engine source, manuscript, personal contact details or private archive is included.

## Interactive portal extension
New derived assets under docs/assets/portal-data: 32 float32 little-endian arrays and archive.json. Source SHA-256 and output hashes are listed in archive.json. Each field comes from the archived inverse-grid truth or one reconstruction column in Cascade2D.mat or Cascade3D.mat. MATLAB column order preserved. The maximum measured relative L2 conversion difference is 2.809084861558708e-08. The 30 clean score records are read without display rounding from cascade_clean.csv. No RF, experimental raw acquisition, source engine or private manuscript archive is added. Derived data require independent distribution clearance.
