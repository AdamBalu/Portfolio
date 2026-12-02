export type WorkProject = {
	title: string;
	/** What kind of work it was: "full stack", "solo", "code review". */
	meta?: string;
	description: string;
	tech: string[];
	/** Only for projects with a public page; most client work has none. */
	url?: string;
	/** A case study: the card spans the whole row and lists these. */
	highlights?: string[];
};

export type Company = {
	id: string;
	name: string;
	role: string;
	years?: string;
	/** An image, or failing that a Material Symbols icon name. */
	logo?: string;
	icon?: string;
	projects: WorkProject[];
};

export const companies: Company[] = [
	{
		id: 'devcors',
		name: 'DevCors',
		role: 'Software Engineer',
		years: '2025 – 2026',
		logo: '/static/devcors.jpg',
		projects: [
			{
				title: 'DevRoute',
				meta: 'full stack',
				description:
					'Route and tender pricing for hauliers that grew into orders, dispatch and live tracking. Map-first UI that works on phones too.',
				tech: ['React', 'MUI', 'MapLibre', 'Playwright']
			},
			{
				title: 'Řeptimus',
				meta: 'web + mobile',
				description:
					'Dispatch system for sugar-beet haulage. Built the dispatcher web with its live fleet map, and the drivers’ mobile app.',
				tech: ['React Native', 'Expo', 'MUI', 'Leaflet']
			},
			{
				title: 'Driverbase',
				meta: 'solo',
				description:
					'Archive for drivers’ CMR papers: scan intake, timestamp sealing, e-signature checks, Czech full-text search. Spec to app, solo.',
				tech: ['React', 'TanStack Query', 'Spring Boot']
			},
			{
				title: 'Yardo',
				description:
					'Container terminal system with a very complex UI. Got to know it inside out, then simplified and improved it: new theme, responsive screens.',
				tech: ['React', 'Redux Toolkit', 'MUI', 'Playwright']
			},
			{
				title: 'CCC CZ Servis',
				description:
					'Portal for fuel cards, tolls and invoicing. Main frontend dev: UI foundation, role-based access, onboarding with contract generation.',
				tech: ['React', 'MUI', 'TanStack Query', 'Zod']
			},
			{
				title: 'Posty',
				meta: 'solo',
				description:
					'Shared team mailbox for CCC: assignees, statuses, tags, drafts, mass email and an admin console. Spec to working app in a week.',
				tech: ['React', 'MUI', 'Tiptap', 'Spring Boot']
			},
			{
				title: 'InnoSped',
				description:
					'Rail freight planning. Built its container registry with inspection history and filters.',
				tech: ['React', 'Tailwind', 'Radix UI', 'TanStack Query']
			},
			{
				title: 'Poštolka',
				meta: 'code review',
				description:
					'Shipment-tracking portals for MSC and MEDLOG on Azure. My part was reviewing the team’s code.',
				tech: ['React', 'TanStack Router', 'MUI', 'Azure']
			}
		]
	},
	{
		id: 'betrian',
		name: 'Betrian',
		role: 'Frontend Developer',
		years: '2023 – 2026',
		logo: '/static/betrian.png',
		projects: [
			{
				title: 'Brno Ossuary admin',
				meta: 'frontend · solo',
				description:
					'Back office for the Brno Ossuary’s ticketing. I built the entire frontend myself, and after release it got only small change requests, no bug reports.',
				tech: ['React', 'MUI', 'FullCalendar', 'Redux Toolkit']
			},
			{
				title: 'Restaurant kiosk system',
				meta: 'in production',
				description:
					'Touchscreen ordering kiosk running at Santa Fe in Prague, plus everything around it: order-number screen, kitchen display and admin.',
				tech: ['React', 'MUI', 'Redux Toolkit', 'TanStack Query']
			},
			{
				title: 'Visit Jakub',
				meta: 'website',
				description:
					'Website for St. James Church in Brno, its multimedia exposition, tower and ossuary, with online tickets. Much of my Betrian time went here.',
				tech: ['React', 'MUI', 'Vite'],
				url: 'https://visitjakub.cz/'
			},
			{
				title: 'St. James ticket kiosk',
				meta: 'frontend',
				description:
					'Self-service touchscreen kiosk at the church for buying tickets on the spot, talking to local hardware over a serial port.',
				tech: ['React', 'TypeScript', 'MUI', 'i18next']
			},
			{
				title: 'OrderPlanner',
				meta: 'frontend',
				description:
					'Complex train route planning app. I got up to speed fast, built new features in this complex setup and fixed the bugs that were holding back its production release.',
				tech: ['React', 'PrimeReact', 'React Flow', 'Zustand']
			},
			{
				title: 'NavData',
				meta: 'frontend',
				description:
					'Live train map on OpenLayers. Most of my work went into map rendering and vehicle clustering, deep in effect-heavy React and some C++.',
				tech: ['React', 'OpenLayers', 'Socket.IO', 'C++'],
				url: 'https://navsuite.cz/en/navdata-en/'
			}
		]
	},
	{
		id: 'freelance',
		name: 'Freelance',
		role: 'Client websites',
		icon: 'handshake',
		projects: [
			{
				title: 'CVČ Košice website',
				meta: 'redesign · launching soon',
				description:
					'The leisure centre’s site ran on an old WordPress theme, cluttered over the years and hard to use on a phone, and its staff couldn’t change how they work. I kept WordPress as the place they edit and built a new Astro site in front of it. A custom parser turns the editors’ formatting habits into designed components across about 600 pages, with no change to their workflow.',
				highlights: [
					'Club finder over 240+ clubs with age filters, and weekly timetables for each workplace',
					'Events sorted by what’s happening soonest, with a date-range calendar and category filters',
					'Paper-collage design with a pop-up diorama hero, a fairy-tale mode and a night mode',
					'Rebuilds whenever staff save, and uploads only the changed files to the centre’s hosting',
					'Preview build that frames every layout problem on the page with a fix and a before/after',
					'Full-text search, WordPress forms in the new design, and old addresses that keep working'
				],
				tech: [
					'Astro',
					'TypeScript',
					'WordPress REST API',
					'GitHub Actions',
					'PHP',
					'Pagefind'
				]
			}
		]
	}
];
