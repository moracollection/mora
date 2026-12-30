# MORA | Taif Atelier
Static site (HTML, CSS, JS). No build step, server or database.

## Edit
- Text, links, WhatsApp number, prices: `js/app.js`
- Photo paths: `js/images.js`
- Design: `css/style.css`
Product codes follow position, so add new items at the end of a collection (card codes: update the offsets in `code` in app.js).

## Publish on GitHub Pages
1. Create a public repository.
2. Add file > Upload files, drag in everything inside this folder (not the ZIP), then Commit.
3. Settings > Pages > Deploy from a branch > main, / (root) > Save.
4. The site appears at https://USERNAME.github.io/REPOSITORY/

Fonts load from Google Fonts.
