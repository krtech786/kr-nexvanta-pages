# KR NEXVANTA — Static Frontend Deployment

Deployment-only repository: contains the built static frontend
(dist output) served by GitHub Pages. It contains **no backend, no
database, no migrations and no secrets**. Source code lives in the
private repository krtech786/kr-nexvanta-multiclient-binary (not
published here).

Built from source commit 416479a21c536aa2164e812eb8cba66f9578b01f by the operator publish
script (scripts/publish-pages.sh). Backend/API must be hosted
separately and configured via VITE_API_BASE_URL at build time; without
it this site shows an explicit static-preview notice and sign-in is
unavailable. SHA256SUMS lists the published files.
