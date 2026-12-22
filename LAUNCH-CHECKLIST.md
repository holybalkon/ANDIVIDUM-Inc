# Launch checklist

Yellow dashed boxes on the site (`data-todo`) are placeholders. Find them all before launch:

    Select-String -Path *.html,products\*.html -Pattern "data-todo" | Select-Object Path -Unique

## Needed from the client / VD
1. VD Partner Portal access (logo, factory photos, production videos, history, catalogues, technical data, certificates).
2. VD logo: save as `img/partner/vd-alusysteme-logo.png`, then run `node tools/partner-logo.mjs`. Use it unmodified.
3. ANDIVIDUM's own warranty terms for Canada (`warranty.html`).
4. Verified technical values per product (`products/*.html`, "Technical data") and the climate table (`partner.html`).
5. Certificates, each with the exact product tested and the European standard.
6. Photos of real ANDIVIDUM installations (`gallery.html`, section "Our installations in Canada").
7. Photos of VD completed projects (VD will add them to the portal).
8. Send the link to `partner.html` to Artur Esayan (VD marketing) for review before publishing.

## VD rules built into the site
- Partnership wording is exactly: "Official Partner of VD AluSysteme Dietrich GmbH, Germany."
- No text says customers get a warranty from VD. Warranty is ANDIVIDUM's.
- Test results are described as product-specific and European. Nothing claims Canadian-standard compliance.

## Notes
- `tools/build.mjs` is outdated (4 products, no VD text). Do not run it, it would overwrite the current pages.
- The six stock-style gallery images are now labelled "Illustrative image / Design inspiration". Two are hotlinked from googleusercontent.com and should be downloaded locally.
