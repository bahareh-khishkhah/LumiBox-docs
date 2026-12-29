# Website quality assurance
## Executed on 29 December 2026

- All four provided source files were materialized and read. RC5 ZIP SHA-256 matched the audit; 119/119 SHA-256 manifest entries matched the extracted input. No input was modified.
- MkDocs 1.6.1 + Material 9.6.22 + pymdown-extensions 10.21.3: strict build completed successfully.
- HTML link/anchor checker: 22 HTML files, including 404; search index exists and is populated. Generic 404 links are excluded from relative-link assertions because their URL is host-dependent.
- Local HTTP browser test under simulated project subpath /LumiBox-docs/: 21/21 content pages returned HTTP 200, had one main H1, and all rendered image elements loaded.
- Headless Chromium: MathJax rendered 20 math containers on theory and at least one equation on compensation. MathJax assets are local; no MathJax CDN requirement.
- Architecture image, gallery, benchmark, desktop and mobile home were checked. Desktop and mobile screenshot review: no horizontal viewport overflow on the 390 px home viewport. Flowchart is rendered PNG; editable DOT and Mermaid source included in review.
- Dark/light toggle: both body schemes changed as expected. Search with focused input, typed TROPUS: 5 matching documents displayed. An initial synthetic fill without opening the search box produced zero results; actual user interaction was verified in a second test.
- Local browser spot checks showed no JavaScript errors or failed image requests. Browser testing used local HTTP only; no GitHub deployment attempted.
- Archive includes 21 content pages, built HTML, source docs, source inventory, eight tutorial snippets, and the GitHub workflow. External DOI destinations are carried from source records; not individually resolved as part of local link validation.

## Not performed
Native MATLAB, k-Wave or ValoMC execution; new scientific simulations; user account/repository creation; external GitHub Actions run; network link availability verification; formal public redistribution clearance. The website QA is not software or scientific validation. GitHub deployment remains gated until explicit rights-holder approval.

# Interactive portal extension QA — 29 December 2026
The original section records tests of the previous documentation build. The following checks were executed for the new portal.

- Export source files verified against the original RC5 manifest: Cascade2D.mat, Cascade3D.mat, cascade_clean.csv. New 32 little-endian float32 display arrays preserve column order and signed values; maximum relative L2 conversion difference 2.809084861558708e-08. This is a representation check only.
- `python tools/check_portal.py`: all 32 binary lengths, SHA-256, finite values, exact encoded peaks and shape metadata verified; all 30 score rows match the source CSV at original numeric precision.
- Strict MkDocs build and check_site.py: 28 HTML files including 404 and populated search index. 27 content pages tested on local HTTP simulated subpath /LumiBox-docs/. No account or external Pages publication.
- Browser: selected dimension, changed 3D slices and verified rendered canvas changed; shared Pa control restricted to calibrated arrays; 2D slice disabled; 3D rotation verified by canvas change, selected reference and threshold and reset.
- Benchmark: all 30 rows, dimensional selection, UBP filter (3 records in 3D), numeric sorting and downloaded filtered CSV of exactly those 3 records.
- Educational physics: default pressure, acoustic time and changed absorption checked against independent analytic formula, reset successful, MathJax rendered.
- Citation: both provisional text/BibTeX modes and download tested. Clipboard operation is browser-permission-dependent; fallback copy instructions included.
- All six portal pages had no horizontal viewport overflow at 390 px. Browser tested all 27 content pages for HTTP response, main H1 and loaded images. Checked visual screenshots including volume and other interactive panels.
- Website remains private; no public repository or deploy action. No new software acceptance, simulation, clinical validation, experimental reprocessing, or tutorial video was performed/created. Voxel view is a thresholded projection; deterministic sampling at >25,000 points is expressly labeled.
- Original RC5 software archive SHA-256 and previous site ZIP unchanged.
