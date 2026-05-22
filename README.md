# ipas-ai-community-landing
Landing page for the iPAS AI application learning community and AI-assisted course material review project.

## Local Preview

This is a static MVP. You can open `index.html` directly, or serve the folder locally:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

## Deployment

The current structure works with Cloudflare Pages as a static site:

- Build command: none
- Output directory: project root

Before publishing, replace:

- `REPLACE_WITH_LINE_BOT_ID` with the actual LINE Bot friend-add URL.

Reviewer registration is already wired to the published Google Form:

- `https://docs.google.com/forms/d/e/1FAIpQLSf9G1DfTB7mWw67No5juptsvJg7Zfpg4drwVhDkgPtsUcQyGg/viewform`
