# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal resume website for Jen Garcia, designed as a single-page static site with potential for future blog expansion. The site serves as a LinkedIn alternative with emphasis on semantic HTML, accessibility, and professional presentation.

## Tech Stack

- **Static Site Generator**: Eleventy (11ty) with Nunjucks templating
- **CSS Framework**: Pico CSS with custom accent color (#aa3044)
- **Templating**: Nunjucks (Jinja-like syntax)
- **Build Tools**: TypeScript support via 11ty
- **Hosting**: GitHub Pages or similar static host

## Development Commands

When the project is initialized, typical commands will include:

```bash
# Install dependencies
npm install

# Development server with hot reload
npm run dev
# or
npx @11ty/eleventy --serve

# Build for production
npm run build
# or
npx @11ty/eleventy

# Clean build artifacts
npm run clean
```

## Site Architecture

### Single-Page Structure

The site is designed as a single-page resume with the following sections:

1. **Header Section**: Personal photo, name/title, professional summary
2. **Skills Section**: Key competencies displayed as cards or bullets
3. **Work History**: Timeline format with positions, dates, and descriptions
4. **Footer/Contact**: Contact information and profile links (GitHub, etc.)

### Content Strategy

Content source is in `plans/resume-site-copy.md`, which contains:
- Professional overview emphasizing systems integration, cross-platform software, and failure analysis
- Work experience at NCR/NCR Voyix (2021-present), Haverstack (2016-present), and Floyd County Productions (2014-2021)
- Focus on systems integration, validation, legacy software, and debugging

### Design Philosophy

- Clean, professional aesthetic leveraging Pico CSS defaults
- Custom accent color (#aa3044) for brand consistency
- Responsive and mobile-friendly
- Semantic HTML throughout
- No backend required—fully static architecture

## Future Expansion

The architecture is designed to support future blog functionality while maintaining:
- Static site generation
- Modular structure for easy content addition
- No backend dependencies

## Important Notes

- Maintain semantic HTML structure throughout
- Ensure accessibility compliance
- Keep designs simple and professional—this is a resume site, not a portfolio showcase
- When adding blog functionality later, maintain the static architecture
