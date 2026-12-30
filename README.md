# Sanjeevini

A Next.js and TypeScript pharmacy catalogue for Aliganj, Lucknow. The landing page uses the local doctor theme, with the catalogue, product photos and shop information from the saved Sehatwell page in wq. Both source folders are independent of this project.

## Local development

Use Node.js 24. Install the locked dependencies with `npm ci`, then run `npm run dev`. Use `/?lang=hi` for Hindi or `/?lang=en` for English. Product names and pack information retain the original catalogue wording.

Run `npm run typecheck` and `npm run build` to check the project. Serve the production build with `npm start`.

## Content

- `app/_data/catalog.json` contains 908 products, 24 categories and the featured lists. The original catalogue referenced 845 product photos. The saved page supplied 33 and the remaining 812 came from the original pharmacy site. All photos are served locally. The other 63 products display a package icon.
- `app/_data/shop.ts` holds the WhatsApp destination, area map link, category translations, price formatting and opening status in India time.
- `app/_components` contains the page sections, bilingual copy and product enquiry dialog. Check the pack comparisons in `catalogue.tsx` whenever prices change.
- The WhatsApp panel at `/#scan` uses the original QR code and links to the pharmacy’s external privacy notice.
- `/products` opens the full catalogue. Search, category, price, prescription and sort choices are kept in the URL. The page displays 24 products at a time and opens individual details in a dialog.
- `app/_styles` contains the theme and pharmacy styles. Fonts, illustrations, photos and the saved WhatsApp QR code are local under `public`.

## Before publishing

The catalogue is a snapshot. It has no live inventory, checkout or payment processing. WhatsApp opens a draft for the visitor to send. Confirm the destination number and QR code with the shop. If the number changes, update the displayed contact in `visit.tsx` and replace `public/images/whatsapp.svg` as well.

The saved configuration used sample contact and registration details. Confirm the business name, street address, contact information, opening hours and registrations with the proprietor. The current illustration links to an area search in Aliganj. The photos come from the theme and are illustrative. Review the pharmacy copy, translations, prices and prescription flags before enabling indexing in `app/layout.tsx`.
