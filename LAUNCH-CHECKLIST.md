# Launch checklist

Yellow dashed boxes on the site (`data-todo`) are placeholders. Find them all before launch:

    Select-String -Path *.html,products\*.html -Pattern "data-todo" | Select-Object Path -Unique

## Needed from the client / VD
1. VD Partner Portal access (logo, factory photos, production videos, history, catalogues, technical data, certificates).
2. VD logo: done. `img/partner/vd-alusysteme-logo.svg` (light backgrounds) and `vd-alusysteme-logo-white.svg` (dark backgrounds). Use them unmodified. Ask VD to confirm these files match their official logo.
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

## Factory data (from "VD AluSysteme дані для сайту ANDIVIDUM.docx")
- Factory photos: 9 photos from `img/factory/` are on `partner.html`. They came from VD's public website. Get VD's written confirmation before publishing. To change the set, edit the list in `tools/partner-photos.mjs` and run `node tools/partner-photos.mjs`.
- Video preview images load from i.ytimg.com when the page opens (before the visitor presses play). privacy.html now has a "Third-party content" section covering YouTube and Google Maps. Update its "Last updated" date before launch.
- 4 videos are embedded on `partner.html` (click to load). Check the spoken language of each before publishing.
- Only EN 1090-1 is VD's own certificate. ISO 9001 and QUALICOAT belong to the paint supplier Axalta and have expired, so they are not on the site. Ask VD for current copies.
- Sound reduction of 8 mm laminated glass: site shows 33 dB (CE data sheet). VD's website says 36 dB. Ask VD.
- SunPro louvre angle: website says 135 deg, 2026 catalogue says 110 deg. The product page shows a placeholder until VD answers.
- ISO 14001 line (Axalta) says valid to 20 January 2027. Remove or refresh it after that date.
- Not yet added from the document: Canadian snow/wind table by city, 106 gallery photos, warranty rules, care text, spelling rules ("inquiry", "-ize"), questions for VD (b2b@vd-alusysteme.de).

## Canadian climate (partner.html)
- The city load table is from the project document (Ontario SB-1 2024, Victoria and Burnaby 2025, BCBC 2018). It shows site loads, not VD capacity.
- Confirm this sentence is true for ANDIVIDUM before publishing: "We size every structure for its own address, and a licensed professional engineer reviews the design where the local authority requires it."
- Still open: whether VD glass has CAN/CGSB-12.1 test reports, and VD structural data a Canadian engineer can review.

## Notes
- `tools/build.mjs` is outdated (4 products, no VD text). Do not run it, it would overwrite the current pages.
- The six stock-style gallery images are now labelled "Illustrative image / Design inspiration". Both are now local in img/gallery-illustrative/. Fonts are local too (onts/, css/fonts.css).

## Updated after the improvement pass
- Header menu now has Warranty and For Professionals (desktop and mobile). Check the header on a 1024 px wide screen.
- Placeholders left (data-todo): warranty.html terms table (needs ANDIVIDUM decisions) and technical tables of aluminum-windows, glass-wall-systems, sliding-glass-systems, winter-garden-glazing (no data in the VD document).
- SunPro louvre angle was removed from the pergola page until VD answers (135 or 110 deg).
- 'VSG' replaced by 'laminated glass' on all pages. Care text added to warranty.html.
- Gallery: VD project photos are not placed yet. The page shows a note and a link to VD's gallery.

## Hidden blocks (search for HIDDEN-UNTIL-FILLED)
These blocks are wrapped in HTML comments until the data arrives. To publish one, delete the comment wrapper and change '[[' and ']]' back to '<!--' and '-->'.
- warranty.html: warranty terms table (ANDIVIDUM terms).
- products/aluminum-windows.html, glass-wall-systems.html, sliding-glass-systems.html: Technical data section (VD data).
- gallery.html: 'Our installations in Canada' section (own photos) and the 'Project photos are being added' note (VD photos). The gallery intro text was changed to match.
