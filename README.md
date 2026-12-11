# chrisdailey.org

Chris Dailey's portfolio, moved off Squarespace. Built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Working on the site

```sh
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # build the static site into dist/
```

Every push to `main` deploys automatically (see `.github/workflows/deploy.yml`).

## Where things live

| What | Where |
| --- | --- |
| Product and Other work projects | `src/content/projects/*.md` |
| Case studies | `src/content/case-studies/*.md` |
| Project and case study images | `src/assets/projects/<slug>/`, `src/assets/case-studies/<slug>/` |
| About, Game design, and other one-off pages | `src/pages/*.astro` |
| Menu, header, and footer | `src/layouts/Base.astro` |
| Fonts and colors | `src/styles/global.css` |

### Add a project

1. Put its images in `src/assets/projects/my-project/`.
2. Copy one of the files in `src/content/projects/` to `my-project.md` and edit the front matter:
   - `group: product` shows it on the home page, `group: other` on Other work, and `group: unlisted` gives it a page at `/my-project/` without listing it anywhere.
   - `order` sets its position in that list.
   - `thumbnail` and `images` point at the files from step 1.
3. Write the description below the front matter in Markdown.

### Add a case study

Add a Markdown file to `src/content/case-studies/`. Images go in `src/assets/case-studies/<slug>/` and are referenced with normal Markdown image syntax. Case studies are listed on the home page.

## Custom domain

The domain is registered with Squarespace. To serve the site at www.chrisdailey.org:

1. Add a file `public/CNAME` containing `www.chrisdailey.org` and push.
2. In Squarespace's DNS settings for the domain, point `www` (CNAME) at `bestchrisdailey.github.io`, and set the apex `@` A records to GitHub Pages' IPs (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153).
3. In the repo's Settings → Pages, enter the custom domain and turn on **Enforce HTTPS** once the certificate is issued.
