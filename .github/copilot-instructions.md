# Project Guidelines

## Code Style
- No established code style or language conventions found yet. Set clear formatting and naming conventions as the codebase grows.

## Architecture
- The project centers on a user workflow for "BridgeNote":
  - User pastes a note into an input box.
  - The app generates: summary, action items, OneNote-ready page, creative rewrite, and an "explain-like-I'm-5" version.
  - Optionally, the app enriches notes using MCP (calendar, recent emails, tasks).
  - User can export results (copy, email, save as markdown).
- See [design/flow.md](design/flow.md) for the core user flow.

## Build and Test
- No build or test scripts found. Add instructions here as soon as code is added.

## Project Conventions
- Document any patterns or conventions as they emerge. Reference specific files and examples.

## Integration Points
- MCP (Model Context Protocol) for enrichment (calendar, email, tasks).
- Export options: clipboard, email, markdown file.

## Security
- No sensitive code or authentication patterns found yet. Document any security-sensitive areas as they are implemented.
