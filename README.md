# Blog

Personal blog built with SvelteKit and MDsveX.

## Tech Stack

- **SvelteKit** - Web framework
- **MDsveX** - Markdown for Svelte components
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

## Development

Install dependencies:

```sh
bun install
```

Start the development server:

```sh
bun run dev
```

## Building

Create a production build:

```sh
bun run build
```

Preview the production build:

```sh
bun run preview
```

## Project Structure

- `src/routes/` - Pages and blog posts
- `src/routes/blog/` - Blog posts written in MDsveX (.svx files)
- `src/lib/components/` - Reusable Svelte components

## Topography benchmarks

Run the repeatable CPU benchmark:

```sh
bun run benchmark:topography
```

It compares the working tree with the pre-optimization implementation at `fee8c7a`. You can choose another compatible baseline with `bun run benchmark:topography --baseline <git-ref>`.

The benchmark verifies identical contour edges at four animation times, warms both implementations, alternates measurement order, and reports median/P95 path-generation time, path-text size, and current numeric-buffer size. Cold geometry setup is measured separately. Run it several times on the same machine with other heavy tasks closed. It does **not** measure browser rendering or total memory use.

For the browser comparison:

1. Build and run the production preview with `bun run build` and `bun run preview`. Keep viewport, device, theme, and reduced-motion settings the same between baseline and optimized versions; reduced motion must be off to measure animation.
2. Record a performance trace while the hero is visible for 10 seconds. Compare scripting, SVG rendering/painting, long tasks, and frame consistency. Repeat on a real mobile device if possible.
3. Scroll the terrain fully offscreen, then hide the tab. Verify animation work stops in both cases and resumes when visible.
4. Compare heap snapshots after garbage collection, then repeat navigation between Home, About, and Writing. Look for growing retained geometry, detached SVG elements, or listeners. The single cached terrain is intentional; temporary heap fluctuations alone do not establish a leak.

Compare the same production-build scenario on the baseline checkout. Development-server timing and CPU-only timings are not substitutes for a browser trace.
