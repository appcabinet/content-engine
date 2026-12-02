---
name: image-search
description: Find and download classical, public-domain paintings that visually express an idea from Marcelo's scripts, discussions, or videos, in his Romantic-sublime aesthetic (Caspar David Friedrich and kin), and save them into the video's library/images folder with credits. Use whenever Marcelo asks for images, paintings, art, b-roll stills, visuals, or references for a script, video, thumbnail, or topic, or says things like "find art for this", "pull some paintings", or "what image would express X", even if he doesn't say "search".
---

# Image Search

Find real paintings that express the *idea* being spoken about, in Marcelo's aesthetic, then save them into the video's workspace.

Before searching, read `.claude/skills/marcelo-brand/references/paintings.md`. It defines the style (Romantic sublime, Friedrich as the anchor), the artists, and what to avoid.

## 1. Turn ideas into images

Image search runs on the video's `transcript.md` (what Marcelo actually said), not on a generated `script.md`. If there's no transcript yet, work from the topic Marcelo gives you.

Read the transcript or topic and pick the 5–10 strongest ideas. For each one, translate the abstract idea into a concrete scene, then **name a specific, known painting** that shows that scene.

This matters more than anything else in this skill. In testing, searches for a generic scene ("eagle above mountains painting", "forest fire night painting", "king on throne painting") returned only Etsy, stock, and print-shop junk. Naming the painting ("Turner Burning of the Houses of Lords and Commons", "Friedrich Morning in the Riesengebirge") returned full-resolution Wikimedia originals every time. Use your knowledge of art history to choose the painting first, then search for it.

| Idea | Scene | Known paintings to search for |
|---|---|---|
| Solitude, building alone | Lone figure from behind facing vastness | Friedrich *Wanderer above the Sea of Fog*, *Monk by the Sea* |
| Struggle, burden, going it alone | Wanderer in a storm | Leypold *Wanderer in the Storm* (Met) |
| Boyhood to manhood, life's journey | Generations on a shore | Friedrich *The Stages of Life*; Thomas Cole *The Voyage of Life* |
| Death of the old self, initiation | Funeral, ruins, winter | Friedrich *Abbey in the Oakwood*, *Monastery Graveyard in the Snow* |
| Rebirth, transcendence, god's-eye view | Dawn from a summit | Friedrich *Morning in the Riesengebirge*, *Easter Morning* |
| Burning away, ego death | Great fire at night | Turner *Burning of the Houses of Lords and Commons* |
| Fragmentation, collapse | Shattered ice, shipwreck | Friedrich *The Sea of Ice* |
| Faith, the divine | Cross on a mountain, light through clouds | Friedrich *Cross in the Mountains (Tetschen Altar)* |
| Kingship, authority | A king | Dürer *Emperor Charlemagne*; Rembrandt *Saul and David* (troubled king, tyrant) |
| Warrior, discipline, limits | Knight at a threshold | Vasnetsov *Knight at the Crossroads*, *Bogatyrs* |
| Wisdom, the magician | Scholar in the dark | Rembrandt *Philosopher in Meditation*, *Faust* etching |
| Love, eros | Lovers in a misty wood | Corot *Orpheus Leading Eurydice* |
| Brotherhood, mentorship | Men together | Friedrich *Two Men Contemplating the Moon*; Rembrandt *Syndics of the Drapers' Guild* |

Ideas with myth or religious themes can use mythic and figurative painting (Rembrandt, Doré, Titian); landscapes stay with Friedrich and his circle.

## 2. Search

Use `mcp__parallel-mcp__image_search` (load it with ToolSearch if it's deferred).

- `objective`: the scene, plus the style, plus where it should come from. Example: *"19th-century Romantic oil painting of a lone traveller in a storm, expressing pushing on through struggle. Muted earthy palette, dramatic light. Public-domain museum scans (Wikimedia Commons, Met, NGA, Rijksmuseum), not modern digital art or prints."*
- `search_queries`: **3 at most** (extra queries are dropped), 2–6 words each. Mix a scene query ("lone traveller storm painting") with an artist query ("Julius von Leypold wanderer").
- `mode`: `"advanced"`.
- Run the searches for different ideas in parallel.

Each result has `title`, `image_url`, `source_page_url`, `width`, and `height`.

## 3. Filter

Keep results only from sources with real public-domain scans:

- `upload.wikimedia.org` (Wikimedia Commons originals)
- `images.metmuseum.org/CRDImages/.../original/...` (Met Open Access)
- `api.nga.gov/iiif/...` (National Gallery of Art)
- Rijksmuseum, Nationalmuseum Sweden, Google Arts & Culture, the National Gallery

Drop Etsy, print-on-demand shops, poster sites, blogs, and wallpaper sites. Drop anything with a known width under about 1500px.

Clean the URLs:
- Strip `?utm_…` query strings.
- For a `thumb.wikimedia.org/.../thumb/a/af/File.jpg/500px-File.jpg` link, use the original: `https://upload.wikimedia.org/wikipedia/commons/a/af/File.jpg`.

Only use real paintings. AI-generated images can't be reliably licensed, so don't search for them, even though Marcelo likes the look of some.

## 4. Look before you keep

Download the top candidates, downscale a preview (`sips -Z 700 in.jpg --out preview.jpg`), and look at it. Check that it fits the aesthetic: muted, solemn, sparse, not busy or bright. Searches often return a correct title with a weak image, or a print-shop crop. Prefer 1–2 strong images per idea over many average ones.

If an image is off-aesthetic or too low-res, delete it and leave it out of `research.md`. Don't save it with a warning flag. Only images you'd stand behind go into the library. If that leaves a beat without an image, try a different painting or leave the beat empty.

## 5. Save

Save into the video folder: `content/{mm-yyyy}/{title}/library/images/`. `library/` is git-ignored.

```bash
curl -sSL -o "library/images/friedrich_wanderer-above-the-sea-of-fog_1818.jpg" "<clean image_url>"
```

- Name files `artist-surname_title-in-kebab-case_year.ext`.
- Plain `curl` works for Wikimedia, the Met, and NGA. Don't put personal info (emails etc.) in headers.
- Check the result with `file` (it should say JPEG/PNG with real dimensions, not HTML).

## 6. Credit

Add a section to the video's `research.md`:

```markdown
## Images

| File | Artist | Title | Date | Collection | License | Source | Use for |
|---|---|---|---|---|---|---|---|
| friedrich_wanderer-above-the-sea-of-fog_1818.jpg | Caspar David Friedrich | Wanderer above the Sea of Fog | c. 1818 | Hamburger Kunsthalle | Public domain | <source_page_url> | Intro: the lone man facing the unknown |
```

The "Use for" column ties each image to the line or idea in the transcript, so the editor knows where it goes.

## 7. Place images in the transcript

Insert each kept image into `transcript.md` directly below the chunk it illustrates:

```markdown
...it is unfortunately every man for himself.

![Julius von Leypold, Wanderer in the Storm (1835)](library/images/leypold_wanderer-in-the-storm_1835.jpg)

I don't know if you guys knew this...
```

Use paths relative to the transcript (`library/images/...`) so they render in Markdown preview. Don't change any of the transcript's words when inserting images. Afterwards, check that every link points to a file that exists.

### Caption every image

Under each image, add a blockquote. Its first line is the filename in code style (Markdown preview hides the image path, so this is how Marcelo finds the file), then a blank `>` line, then a 2–4 sentence caption. It's an aside, like the historical sidebars in a Robert Greene book, not a footnote explaining the connection. Cover some of:

- the era and the circumstances it was painted in (the artist's life, a historical event, who bought it)
- the story or myth it depicts, and the motifs running through it
- the idea the artist was communicating

End on a line that resonates with what Marcelo is discussing, without spelling out the link. Keep it tasteful and a little philosophical, and get the facts right; hedge ("reportedly", "some scholars think") when a detail is uncertain. Italicise painting titles, but don't wrap the whole caption in italics, because the nested italics break.

```markdown
![Julius von Leypold, Wanderer in the Storm (1835)](library/images/leypold_wanderer-in-the-storm_1835.jpg)

> `leypold_wanderer-in-the-storm_1835.jpg`
>
> Julius von Leypold worked in Dresden in the 1830s, in the circle of Friedrich and the Norwegian painter J.C. Dahl. His wanderer leans into the wind past a wayside shrine and a crumbling wall, under bare trees bent by the storm. There's no companion and no shelter in sight. The Romantics knew this figure well: the man who has to cross the open ground alone.
```

These transcripts, images, and captions will later be turned into standalone articles, so write captions that stand on their own. If the artist died more than 70 years ago, the painting is public domain; museum Open Access scans (Met, NGA, Rijksmuseum) are also free to use. Note when a photo or scan might carry its own rights.

## Calibration notes

Marcelo will review the results and say which images fit his taste. Record what he likes and dislikes here so future searches improve.

- **2026-11 (masculine-archetypes part 1): approved.** Friedrich landscapes, Rembrandt chiaroscuro, Vasnetsov, Leypold, Turner and Corot all landed.
- Rejected: bright, sentimental religious academic painting (Bloch *Resurrection*) and flat gold medieval icons (Dürer *Charlemagne*).
- Marcelo's rule: anything flagged as off doesn't get saved at all.
