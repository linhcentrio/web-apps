# Self-hosted Fonts

This directory contains self-hosted font files for the Vinh Fruit Commerce storefront.

## Required Font Files

Download the following font files in **woff2** format and place them in this directory.

### Be Vietnam Pro (Heading font)

| Filename | Weight | Style |
|----------|--------|-------|
| `be-vietnam-pro-400.woff2` | 400 (Regular) | normal |
| `be-vietnam-pro-400-italic.woff2` | 400 (Regular) | italic |
| `be-vietnam-pro-500.woff2` | 500 (Medium) | normal |
| `be-vietnam-pro-600.woff2` | 600 (SemiBold) | normal |
| `be-vietnam-pro-700.woff2` | 700 (Bold) | normal |

### Inter (Body font)

| Filename | Weight | Style |
|----------|--------|-------|
| `inter-400.woff2` | 400 (Regular) | normal |
| `inter-400-italic.woff2` | 400 (Regular) | italic |
| `inter-500.woff2` | 500 (Medium) | normal |
| `inter-600.woff2` | 600 (SemiBold) | normal |
| `inter-700.woff2` | 700 (Bold) | normal |

## How to Download

1. **Be Vietnam Pro**: Download from [Google Fonts](https://fonts.google.com/specimen/Be+Vietnam+Pro) — select weights 400, 500, 600, 700 and use a tool like [google-webfonts-helper](https://gwfh.mranftl.com/fonts/be-vietnam-pro) to get woff2 files.

2. **Inter**: Download from [Google Fonts](https://fonts.google.com/specimen/Inter) or the [official Inter repository](https://github.com/rsms/inter) — select weights 400, 500, 600, 700.

## Usage

The `@font-face` declarations are defined in `src/styles/fonts.css` and reference these files via `/fonts/` URL path. The CSS is imported in `src/styles/tokens.css` or directly in the base layout.

## Notes

- Use `font-display: swap` for better perceived performance
- woff2 format provides the best compression for modern browsers
- All major browsers support woff2 (Chrome, Firefox, Safari, Edge)
