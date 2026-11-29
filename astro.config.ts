import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';

import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders, svgoOptimizer } from 'astro/config';

export default defineConfig({
	build: {
		inlineStylesheets: 'auto',
	},
	scopedStyleStrategy: 'attribute',
	base: '/',
	devToolbar: {
		enabled: true,
	},
	site: 'https://astrolicious.dev/',
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Inter',
			cssVariable: '--font-inter',
			weights: ['100 900'],
			subsets: ['latin', 'latin-ext'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Dosis',
			cssVariable: '--font-dosis',
			weights: ['200 800'],
			subsets: ['latin', 'latin-ext'],
		},
	],
	prefetch: {
		prefetchAll: false,
		defaultStrategy: 'hover',
	},
	experimental: {
		clientPrerender: true,
		svgOptimizer: svgoOptimizer(),
	},
	session: false,
	markdown: {
		shikiConfig: {
			theme: 'github-dark-high-contrast',
		},
	},
	integrations: [mdx()],
	output: 'static',
	adapter: cloudflare({
		imageService: 'passthrough',
	}),
	vite: {
		plugins: [tailwindcss()],
	},
});
