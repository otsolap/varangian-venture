// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import varangianTheme from 'varangian-theme';

const locale = process.env.SITE_LOCALE === 'fi' ? 'fi' : 'en';
const site =
	locale === 'fi'
		? 'https://varjaginkaarti.fi'
		: 'https://varangianventure.com';

// https://astro.build/config
export default defineConfig({
	site,
	outDir: `./dist/${locale}`,
	vite: {
		define: {
			'process.env.SITE_LOCALE': JSON.stringify(locale),
		},
	},
	adapter: cloudflare({
		imageService: 'compile',
		prerenderEnvironment: 'node',
		configPath: locale === 'fi' ? './wrangler.fi.jsonc' : undefined,
	}),
	integrations: [varangianTheme(), sitemap()],
	session: false,
	env: {
		schema: {
			CONVERTKIT_API_KEY: envField.string({
				context: 'server',
				access: 'secret',
			}),
			CONVERTKIT_FORM_ID: envField.string({
				context: 'server',
				access: 'secret',
			}),
			CONVERTKIT_SECRET_KEY: envField.string({
				context: 'server',
				access: 'secret',
				optional: true,
			}),
			CONTACT_TO: envField.string({ context: 'server', access: 'secret' }),
			CONTACT_FROM: envField.string({
				context: 'server',
				access: 'secret',
				optional: true,
			}),
		},
	},
});
