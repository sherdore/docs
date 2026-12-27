// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Products on public sale, then products still in early access (documented with a notice on
// each overview page). When an early-access product launches, move it into `products` and
// delete the notice at the top of its index.md.
const products = [
	{ label: 'HVAC', slug: 'hvac' },
	{ label: 'Dental', slug: 'dental' },
	{ label: 'Uptime', slug: 'uptime' },
	{ label: 'Verification', slug: 'verification' },
	{ label: 'Backup', slug: 'backup' },
	{ label: 'Shield', slug: 'shield' },
	{ label: 'ERP', slug: 'erp' },
];

const earlyAccess = [
	{ label: 'Marketing', slug: 'marketing' },
	{ label: 'Compass', slug: 'compass' },
	{ label: 'Proxies', slug: 'proxies' },
	{ label: 'SEO', slug: 'seo' },
	{ label: 'Sites', slug: 'sites' },
	{ label: 'Knowledge Base', slug: 'kb' },
];

const productGroup = (p) => ({
	label: p.label,
	collapsed: true,
	items: [{ autogenerate: { directory: `products/${p.slug}` } }],
});

const movedToMarketing = [
	['outreach', ''],
	...['api-keys-and-team', 'automation', 'connections', 'contacts', 'deliverability', 'email-campaigns', 'inbox', 'prospecting', 'sms-and-whatsapp'].map((page) => [`outreach/${page}`, `${page}/`]),
	['social', ''],
	['social/connect-accounts', 'social-accounts/'],
	['social/posts', 'social-posts/'],
	['social/media', 'social-media-library/'],
	['social/calendar-and-analytics', 'social-calendar-and-analytics/'],
	['social/ai-captions', 'social-ai-captions/'],
	['social/team', 'api-keys-and-team/'],
];

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.sherdore.com',
	// Outreach and Social became SherDore Marketing in December 2026.
	redirects: {
		...Object.fromEntries(movedToMarketing.map(([from, to]) => [`/products/${from}`, `/products/marketing/${to}`])),
		'/products/dental/recurring-plans': '/products/dental/recall-plans/',
		'/products/erp/lead-capture-forms': '/products/erp/forms/',
		'/products/erp/field-service': '/products/hvac/',
	},
	integrations: [
		starlight({
			title: 'SherDore Docs',
			description: 'Guides and reference for your SherDore account and every SherDore product.',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/sherdore/docs' }],
			editLink: { baseUrl: 'https://github.com/sherdore/docs/edit/main/' },
			lastUpdated: true,
			sidebar: [
				{ label: 'Getting started', items: [{ autogenerate: { directory: 'getting-started' } }] },
				{
					label: 'Products',
					items: [{ label: 'All products', slug: 'products' }, ...products.map(productGroup)],
				},
				{ label: 'Early access', collapsed: true, items: earlyAccess.map(productGroup) },
			],
		}),
	],
});
