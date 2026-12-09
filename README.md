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
