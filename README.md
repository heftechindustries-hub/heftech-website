# Heftech Industries website

Static site served by GitHub Pages at https://heftechindustries.com (see `CNAME`).

## Structure
- `index.html`: homepage
- `pre-engineered-buildings/`, `industrial-sheds-warehouses/`, `structural-steel-fabrication/`: service landing pages
- `assets/css/site.css`, `assets/js/site.js`: shared styles and scripts
- `assets/img/`: logo, favicons, social share image (`og-image.jpg`, 1200×630)
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html`

## When you add a page
1. Copy one of the service pages and change the title, description, canonical URL, `og:url`, H1 and JSON-LD.
2. Add the URL to `sitemap.xml`.
3. Link to it from the homepage and the footer.

## After deploying
- Submit `https://heftechindustries.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Keep the business name, address and phone number identical here and on the Google Business Profile.

## Photos
- `assets/img/mmrda-girder-erection*` and `assets/img/peb-steel-frame-rafters-purlins.webp`: Heftech's own project photos.
- `assets/img/stock/`: free photos from [Unsplash](https://unsplash.com/license) (commercial use allowed, attribution appreciated). They're used only as backgrounds and labelled illustrations, never as Heftech projects. Replace them with real site photos when available.
  - steel-building-interior-clear-span, empty-warehouse-steel-columns: Craftsman Concrete Floors (unsplash.com/@craftsmanconcrete_official)
  - warehouse-racking-high-eave: Lance Chang (unsplash.com/@carmendis)
  - grinding-steel-beam: Josh Beech (unsplash.com/@ig_joshabeech)
  - steel-fabrication-cutting: Cemrecan Yurtman (unsplash.com/@cmrcn_)
- Name new photos descriptively (e.g. `warehouse-sinnar-70000-sqft.webp`), compress to WebP under ~200 KB, and always write `alt` text.

## Enquiry form (Web3Forms)
The contact form posts to [Web3Forms](https://web3forms.com), which emails each enquiry to the address the access key was created with.
- The key goes in `index.html`, in the hidden field `<input type="hidden" name="access_key" value="...">`. It's designed to be public, so it's safe in the page.
- Until a real key is set, the form falls back to opening the visitor's email app.
- The WhatsApp estimator also emails a copy of each enquiry, so a lead isn't lost if the visitor never presses Send in WhatsApp.
- Spam protection: a hidden `botcheck` field. If spam gets through, turn on hCaptcha in the Web3Forms dashboard.
- Free plan: 250 submissions per month.
