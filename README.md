# jengarcia.net

Personal resume website for Jen Garcia, built with Eleventy (11ty) and Pico CSS.

## Quick Start

This project uses a dev container for development on atomic Fedora systems.

### Option 1: VS Code (Recommended)

1. Install the "Dev Containers" extension in VS Code
2. Open this folder in VS Code
3. Click "Reopen in Container" when prompted
4. Once the container is ready, run `npm run dev`
5. Visit http://localhost:8080

### Option 2: Podman CLI

```bash
# Start container with mounted workspace
podman run -it --rm \
  -v "$(pwd):/workspace:Z" \
  -w /workspace \
  -p 8080:8080 \
  mcr.microsoft.com/devcontainers/javascript-node:22 \
  bash

# Inside container:
npm install
npm run dev
```

## Available Commands

- `npm run dev` - Start development server with hot reload (port 8080)
- `npm run build` - Build site to `_site/` directory
- `npm run clean` - Remove build artifacts

## Project Structure

```
├── src/
│   ├── _data/           # JSON data files (site, resume, contact)
│   ├── _includes/       # Nunjucks templates and partials
│   ├── assets/          # CSS, images, and other static files
│   └── index.njk        # Main page template
├── .devcontainer/       # Dev container configuration
├── _site/               # Generated site (after build)
└── eleventy.config.js   # Eleventy configuration
```

## Customization

### Update Resume Content

Edit the JSON files in `src/_data/`:
- `resume.json` - Work experience, expertise, and overview
- `contact.json` - Email and social links
- `site.json` - Site metadata

### Modify Styles

Custom styles are in `src/assets/css/custom.css`. The site uses Pico CSS as a base framework, with custom styling for:
- Profile header layout
- Expertise cards grid
- Experience timeline
- Contact section

To change the accent color, update the CSS variables at the top of `custom.css`.

## Tech Stack

- **Static Site Generator**: Eleventy 3.x
- **CSS Framework**: Pico CSS 2.x
- **Templating**: Nunjucks
- **Node.js**: 22.x (in dev container)

## Deployment

Build the site for production:

```bash
npm run build
```

The built site will be in the `_site/` directory, ready to deploy to any static hosting service (GitHub Pages, Netlify, Vercel, etc.).

## Future Expansion

The architecture supports adding a blog in the future while maintaining the static site approach. See `CLAUDE.md` for development guidelines.
