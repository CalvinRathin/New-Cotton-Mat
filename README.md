# New Cotton Mat website

A static site (HTML, CSS and JS only) for New Cotton Mat: colourful handwoven cotton mats at wholesale prices, sold locally in Velachery, Chennai. No build step, so it works as-is on GitHub Pages.

## Before you publish

Open `script.js` and edit the top block:

```js
const CONTACT = {
  phone: "917871358292",          // country code + number, digits only
  displayPhone: "+91 7871358292"
};
```

The WhatsApp buttons and the enquiry form use this number. Prices, sizes and products are in the `PRODUCTS` list just below it.

## Put it on GitHub Pages

1. On github.com, create a new repository (for example `new-cotton-mat`), public.
2. Upload everything in this folder (`index.html`, `styles.css`, `script.js`, `.nojekyll`, the `images` folder), or from a terminal:
   ```
   git init
   git add .
   git commit -m "New Cotton Mat website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/new-cotton-mat.git
   git push -u origin main
   ```
3. In the repo go to Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", branch `main`, folder `/ (root)`, and Save.
4. After a minute your site is live at `https://<your-username>.github.io/new-cotton-mat/`.

## Updating

- Change a price: edit `price` / `mrp` in `script.js`.
- Replace a photo: overwrite the file in `images/` (same name).
- Add a product: add a line to `PRODUCTS` and drop its photo in `images/`.

## Custom domain (optional)

Settings, then Pages, then Custom domain. Add a CNAME record at your domain registrar pointing to `<your-username>.github.io`.
