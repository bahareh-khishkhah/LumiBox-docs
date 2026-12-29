# LumiBox · GitHub Pages source, RC5 author review
A standalone MkDocs Material documentation project. It is not the MATLAB runtime. No code or manuscript has been edited. No public repository or website has been created.

## Local use
Python 3.12 recommended. From this folder:
```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-docs.txt
python -m mkdocs build --strict
python tools/check_site.py
python -m mkdocs serve
```
Open http://127.0.0.1:8000/. The generated site is under `site/`. Serve it via HTTP (search may not function with file:// URLs). MathJax is included locally with its upstream license. See PUBLISH_FA.md for GitHub instructions.

## Publication restrictions
The figures, guide, tables, documentation, and research summaries are author-review copies. Do not push even these sources to a public repository before rights-holder clearance. A private repository is not necessarily a private Pages site. The default workflow only builds and checks; Pages deployment is gated by explicit manual workflow input and a repository variable. The approval variable is not evidence of rights; obtain written clearance first. Remove any unapproved assets and claims. Do not copy this site's files into the RC5 archive because that changes its manifest.

The source ZIP and bundled generated HTML are for private inspection. GitHub Actions is provided but has not been run on GitHub. No software release link is invented.

Refer to review/SOURCES.md and review/QA.md for traceability and build checks.

## Interactive scientific portal extension
The new Interactive tab includes side-by-side archive slice comparison, thresholded 3D voxel viewer, filterable benchmark scatter/table, separate analytic physics lab, FAQ and provisional citation helper. Browser-only with no external service or solver. Start the supplied build with `python3 -m http.server 8000 --directory site`. The 32 derived display arrays remain private. Added data verification: `python tools/check_portal.py`. To regenerate visualization-only data from the privately extracted software source (requires SciPy/NumPy), run `python tools/export_portal_data.py /path/to/LumiBox-1.0.0-rc.5`. Do not publish the new derived arrays until their rights are cleared.
