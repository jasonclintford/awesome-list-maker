# Awesome List Maker

A focused, visual editor for creating high-quality GitHub awesome lists with advanced markdown WYSIWYG editing.

## What it does

- Uses a full WYSIWYG markdown editor (Toast UI Editor) for fast writing and formatting.
- Includes awesome-list-specific builders for:
  - list metadata (title + description)
  - categories
  - resource entries (name, URL, description, tags)
- Generates markdown in a clean awesome-list structure with:
  - `## Contents`
  - category sections
  - `## Contributing`
  - `## License`
- Imports existing `.md` files and syncs builder data from markdown.
- Exports as `README.md` for direct GitHub upload.
- Exports a one-click awesome list package zip with:
  - `README.md` (always)
  - optional `LICENSE` (MIT template)
  - optional `CONTRIBUTING.md` template
- Runs a quality guard checklist to help keep lists informative and complete.
- Autosaves draft state in `localStorage`.

## Usage

1. Start local dev server:
   - `npm run dev` (or `npm.cmd run dev` in PowerShell if script policy blocks `npm`)
   - or double-click `start-dev.cmd`
2. Open `http://localhost:5173` in your browser.
3. Pick a preset or start from scratch.
4. Add categories and resources from the builder panel.
5. Use WYSIWYG editor for advanced markdown edits.
6. Download `README.md` or export the package zip when ready.

## Scripts

- `npm run dev` - run local static dev server on port `5173`
- `npm run dev:open` - run server and open browser
- `npm run check` - syntax check `app.js`

## Package Export

- Use the **Package Export** panel in the app.
- Toggle optional files:
  - `LICENSE`
  - `CONTRIBUTING.md`
- Set copyright owner and year for the MIT template.
- Click **Export Awesome Package (.zip)**.

## Notes

- Uses CDN-hosted dependencies (Toast UI Editor, JSZip, Google Fonts), so internet access is required when loading the page.
- The local dev server has no external dependencies and is implemented in `scripts/dev-server.js`.
