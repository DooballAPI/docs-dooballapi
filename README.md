# DooballAPI Documentation

Documentation site for DooballAPI, built with [VitePress](https://vitepress.dev/).

## Prerequisites

- Node.js version 18+

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start the development server**:

   ```bash
   npm run docs:dev
   ```

   Then open your browser at `http://localhost:5173`.

## Build for Production

To build the documentation for deployment:

```bash
npm run docs:build
```

To preview the production build locally:

```bash
npm run docs:preview
```

## Project Structure

- `docs/` - Contains the markdown source files for the documentation.
- `docs/.vitepress/config.mts` - VitePress configuration file.
