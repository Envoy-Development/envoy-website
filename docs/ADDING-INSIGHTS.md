# Adding to the Resource Center

The Resource Center (menu label: **Resources**) holds Cost Control Corner pieces now, and later articles, blog posts, published articles and research.

| File | What it is |
| --- | --- |
| `site/resources.html` | The Resource Center page: a featured piece, then one block per section |
| `site/resources-*.html` | One page per piece, for example `resources-residual-carbonate.html` |
| `site/assets/insights/` | Images and card thumbnails |
| `site/css/insights.css` | Styling for both. You should not need to change it. |
| `site/js/insights.js` | The section tabs on the Resource Center page |

(The css, js and image folders are still named "insights" from the first draft. Visitors never see those names.)

## Sections

`resources.html` has these sections, in this order:

1. **Cost Control Corner** (showing)
2. **Videos** (showing)
3. **Articles** (hidden)
4. **Blog** (hidden)
5. **Published Articles** (hidden)
6. **Research** (hidden)

A hidden section has the word `hidden` in its opening line, for example
`<div class="ins-section" id="blog" data-section="Blog" hidden>`, and a comment above it.
To show it, add at least one card inside it and delete the word `hidden`.
Once two or more sections are showing, tabs (All, Cost Control Corner, Blog, ...) appear at the top automatically.

## Add a video

Each video is one card in the **Videos** section of `resources.html`. Copy one
`<a class="ins-card ins-video" ...>...</a>` block, put it first (newest first), and change:
- the video id in **two** places: the link (`watch?v=VIDEO_ID`) and the thumbnail
  (`i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg`). The id is the part of the YouTube link after `watch?v=`.
- the length (for example `2:58`), the title and the one-line description.

The card opens the video on YouTube in a new tab. The thumbnail comes from YouTube automatically.

## Add a new piece

1. **Copy an existing page.** In `site/`, copy `resources-chemical-overfeed.html` and rename it, for example `resources-cip-cycle-time.html`. Use lowercase words separated by hyphens.
2. **Change the top of the page.** In the new file, update:
   - `<title>` and `<meta name="description">` near the top
   - the tags under the **← Resource Center** link (section, industry, topic)
   - the `<h1>` title, the summary under it (`hero-sub`), and the read time
   - the hero image, or leave it out (the overfeed page has none)
3. **Replace the text** between the two markers
   `<!-- ═══ ARTICLE TEXT STARTS ... -->` and `<!-- ═══ ARTICLE TEXT ENDS ═══ -->`.
   Building blocks you can copy from the existing pages:
   - `<p class="ins-lead">` for the opening paragraph
   - `<h2>` for section headings
   - `<div class="ins-stat">` for one big number with a sentence
   - `<ol class="ins-steps">` for numbered points with a bold title
   - `<figure class="ins-fig">` for an image with a caption
   - `<div class="ins-bottom">` for the dark "Cost control tip" or "Bottom line" box
4. **Update "Related on this site" and "More from the Resource Center"** at the bottom of the page.
5. **Add a card to `resources.html`.** Copy one `<a class="ins-card" ...>...</a>` block into the right section, and change its link, image, tags, title, one-line summary and read time. Set `data-section="..."` to the section name, spelled exactly as above.
   - To feature a piece instead, swap its card into the **FEATURED** block at the top and move the old featured card into its section.
6. **Images.** Put them in `site/assets/insights/`. Card thumbnails look best at 16:9, about 1200 px wide, saved as JPG. Charts can stay PNG.
7. **Check it.** Open `site/resources.html` in a browser, click through to the new page, and check it in a narrow window too.

## Writing rules for this site

- Product names always carry "Envoy": Envoy Process Reliability Reporting, Envoy Smart Centerlines, Envoy Intelligence.
- Say "plant" in general content. "Mill" is fine in pulp and paper pieces.
- US spelling. Mark example figures as illustrative.
- Only use images Envoy owns or has rights to. Leave out images with other companies' logos, branding or AI-tool watermarks.
