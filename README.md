# Portfolio

This is a static portfolio site for GitHub Pages. The homepage contains a recent-updates feed, and the navigation links to category pages with subcategories and clearly labeled example project cards. `project-template.html` is a reusable, unindexed example page, not a finished project.

## Add your content

1. Edit `index.html` to replace the example update. Add more `update-card` articles in newest-first order as you have news to share. Edit `coding.html`, `gaming.html`, `music.html`, and `visuals.html` to replace the placeholder project panels under each subcategory. Keep subcategory IDs in sync with the navigation links.
2. Copy `project-template.html` to a new HTML file in the repository root, for example `my-project.html`. Replace the placeholder title, summary, category, role, tools, overview, and process text.
3. Replace the image placeholder with your own media, using a relative path and descriptive `alt` text for images. Add real project or social links only when you have destinations.
4. Update the new page's `<title>` and description, remove its `noindex` meta tag when it is ready to publish, and change the corresponding category card link to the new filename. Update the project page's back link to its category or subcategory. Leave `project-template.html` unindexed as a reusable starting point.

The navigation is included in each HTML page; update each copy when changing categories or subcategories. The navigation and stylesheet use root-level relative paths. If you place project pages in subdirectories, adjust their stylesheet, script, image, navigation, and category links accordingly. All pages use `js/theme.js` to follow the system theme until a visitor chooses a preference; the choice is stored in the browser when storage is available.

## Panels

The site uses the original `mainpanel` and `panel` structure: place one or more `.panel` elements inside a `.mainpanel`, and set panel widths with inline percentages (for example `style="width:50%"`). Panels share the available row width; widths larger than 100% can be used as relative proportions. The row uses flexbox and wraps on smaller screens. Category and project-detail panels become full width at 1000px and below.

Open `index.html` in a browser to preview the site. Check both themes, navigation links, and narrow-screen layouts after editing.
