# Mermaid + ELK bundle

`lazyftp/docs/vendor/mermaid-11.17.2-elk.min.js` is Mermaid 11.17.2 with the ELK layout
(`@mermaid-js/layout-elk` 0.2.3, which bundles elkjs, EPL-2.0) built into one file, so the
docs diagrams get the clean orthogonal edges GitHub shows and no CDN is needed.
Licenses: `vendor/LICENSE-mermaid` (MIT), `vendor/LICENSE-elkjs.md` (EPL-2.0).

To rebuild or upgrade, in an empty scratch directory:

    npm init -y
    npm i --ignore-scripts mermaid@11.17.2 @mermaid-js/layout-elk@0.2.3 esbuild
    cp <this repo>/tools/mermaid-elk/entry.js .
    npx esbuild entry.js --bundle --minify --format=iife --platform=browser \
        --legal-comments=none --outfile=mermaid-<version>-elk.min.js

Then copy the output into `lazyftp/docs/vendor/`, refresh the two LICENSE files, and update the
file name in `tools/lazyftp-docs-template.html`.
