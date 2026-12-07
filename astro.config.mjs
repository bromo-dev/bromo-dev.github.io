// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';

// https://astro.build/config
export default defineConfig({
	// The custom domain, set in public/CNAME: GitHub Pages serves this repository there.
	site: 'https://bromo.dev',
	integrations: [
		// Renders ```mermaid code blocks as diagrams. Must come before Starlight.
		mermaid({ autoTheme: true }),
		starlight({
			title: 'bromo-dev',
			description: 'Open-source extensions for OpenTelemetry.',
			logo: { src: './src/assets/logo.svg', replacesTitle: false },
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/bromo-dev' }],
			editLink: { baseUrl: 'https://github.com/bromo-dev/bromo-dev.github.io/edit/main/' },
			lastUpdated: true,
			// A project's documentation pages, when there are some, get a sidebar group here:
			// sidebar: [{ label: '<project>', items: [{ label: 'Overview', slug: '<project>' }] }],
		}),
	],
});
