import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	accountId: '69e5e09fd9c27bf9e7540c12be67ab9d',
	worker: {
		name: 'website',
		compatibilityDate: '2026-12-01',
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint: '@astrojs/cloudflare/entrypoints/server',
		limits: {
			cpuMs: 60000,
		},
		workersDev: false,
		previewUrls: false,
		observability: {
			issues: {
				enabled: true,
			},
			logs: {
				enabled: true,
				headSamplingRate: 1,
				invocationLogs: true,
				persist: true,
			},
			traces: {
				enabled: true,
				headSamplingRate: 1,
			},
		},
		domains: [
			'astrolicious.dev',
			{ hostname: 'preview.astrolicious.dev', production: false, previews: true },
		],
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
