# Editorial Pattern Studio

A WordPress-focused static prototype for building reusable editorial review content. It demonstrates content modeling, live preview, and Gutenberg block serialization without connecting to a CMS.

## Run
Open index.html in a modern browser or serve with `python -m http.server 8000`. No dependencies.

## Features and architecture
- Editable title, category, summary, and rating with synchronized responsive preview.
- Generate a group containing heading and paragraph blocks.
- Escape HTML before constructing markup; render preview text via textContent.
- Clipboard copy with manual-copy fallback.

## Verification checklist
1. Change each field and inspect the preview and generated markup.
2. Enter characters such as <, >, &, and quotes; verify escaped output.
3. Try clipboard copy on localhost or HTTPS, and test fallback where denied.
4. Paste generated block markup into a test WordPress site's Code editor, switch to Visual editor, and inspect block validation and theme presentation. This integration has not yet been verified.
5. Check mobile reflow and keyboard operation.

## Limitations and provenance
No WordPress authentication, plugin installation, or live publishing. Preview appearance is illustrative and depends on the destination theme. AI-assisted portfolio demonstration using fictional content, not a client project. Browser testing is pending. Enable GitHub Pages from main / root to publish the static demo.

## Automated checks

Run `node --test tests.mjs` with Node.js 20 or newer. The suite checks source structure, JavaScript syntax, and selected logic or mocked interactions. The assertions were verified against the committed source in a JavaScript harness; the Node CLI and real-browser checks have not been run here. These are not end-to-end tests.
