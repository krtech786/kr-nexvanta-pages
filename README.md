# KR NEXVANTA — Static Frontend Deployment

Deployment-only repository: contains the built static frontend
(dist output) served by GitHub Pages. It contains **no backend, no
database, no migrations and no secrets**. Source code lives in the
private repository krtech786/kr-nexvanta-multiclient-binary (not
published here).

Built from source commit b09546d223204ba1e1aa6acc0c326700e345a363 by the operator publish
script (scripts/publish-pages.sh). Backend/API must be hosted
separately and configured via VITE_API_BASE_URL at build time; without
it this site shows an explicit static-preview notice and sign-in is
unavailable. SHA256SUMS lists the published files.
