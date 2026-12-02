type Project = {
	title: string;
	description: string;
	chipColor: 'emerald' | 'blue' | 'purple' | 'amber' | 'pink' | 'teal';
	borderColor?: string;
	imgSrc: string;
	imgWidth: number;
	url: string;
	/** A store listing shown as a separate link, when the card itself opens the website. */
	storeUrl?: string;
	chipLabels: string[];
};

type SmallProject = {
	title: string;
	imgSrc: string;
	imgWidth: number;
	chipLabel: string;
	url: string;
	borderColor?: 'white' | 'blue';
};

export const projects: Project[] = [
	{
		title: 'BookTheSport',
		description:
			'Booking system for sports centres: online booking and payments, passes and QR check-in at reception. Built end to end with my own agentic AI workflow',
		chipColor: 'teal',
		borderColor: 'border-teal-200 dark:border-teal-900',
		chipLabels: ['Fullstack', 'Web + mobile', 'Built with AI agents'],
		imgSrc: '/static/bookthesport-logo.svg',
		imgWidth: 30,
		url: 'https://bookthesport.com/en/'
	},
	{
		title: 'Fullstack Academy',
		description:
			'My own course, from backend and architecture to React and AI agents, with the lessons played as a 3D game',
		chipColor: 'amber',
		borderColor: 'border-amber-100 dark:border-amber-900',
		chipLabels: ['3D game', 'Hands-on labs', 'English + Slovak'],
		imgSrc: '/static/fullstack-academy-logo.svg',
		imgWidth: 30,
		url: 'https://balus-fullstack-academy.pages.dev/'
	},
	{
		title: 'Detox Rank',
		description: 'Mobile application for overcoming dopamine addiction',
		chipColor: 'blue',
		borderColor: 'border-blue-200 dark:border-blue-900',
		chipLabels: [
			'2,500+ Downloads',
			'4.7 star rating',
			'200+ active devices',
			'Maintained'
		],
		imgSrc: '/static/detoxrank-light.svg',
		imgWidth: 25,
		url: 'https://play.google.com/store/apps/details?id=com.blaubalu.detoxrank&hl=en',
		storeUrl:
			'https://play.google.com/store/apps/details?id=com.blaubalu.detoxrank&hl=en'
	},
	{
		title: 'Choreo',
		description:
			'Whose turn is it? A squishy chore rotation for shared flats, with XP, badges and a monthly prize for the top flatmate',
		chipColor: 'pink',
		borderColor: 'border-pink-200 dark:border-pink-900',
		chipLabels: ['Gamified', '7 languages', 'Installable app', 'Fullstack'],
		imgSrc: '/static/choreo-logo.svg',
		imgWidth: 30,
		url: 'https://thechoreo.vercel.app/',
		storeUrl:
			'https://play.google.com/store/apps/details?id=com.blaubalu.thechoreo'
	}
];

export const smallProjects: SmallProject[] = [
	{
		title: 'Fancy Driller',
		imgSrc: '/static/fancy-driller-logo.svg',
		imgWidth: 100,
		chipLabel: 'Exam prep',
		url: 'https://fancy-driller.vercel.app/'
	},
	{
		title: 'Chore calendar',
		imgSrc: '/static/chore-calendar-logo.png',
		imgWidth: 90,
		chipLabel: 'Task calendar',
		url: 'https://chorecalendar.vercel.app/'
	},
	{
		title: 'SnapShow',
		imgSrc: '/static/snapshow-light.svg',
		imgWidth: 100,
		chipLabel: 'Team project',
		url: 'https://snap-show.vercel.app/'
	},
	{
		title: 'MH Shop',
		imgSrc: '/static/mh-store-logo.svg',
		imgWidth: 120,
		chipLabel: 'Online store',
		url: 'https://mh-shop.vercel.app/'
	},
	{
		title: 'Fotosandrik',
		imgSrc: '/static/rings-light.svg',
		imgWidth: 120,
		chipLabel: 'Simple design',
		url: 'https://fotosandrik.sk/'
	}
];

/** Shown when the "Other projects" tile in the grid's corner swaps the grid. */
export const moreProjects: SmallProject[] = [
	{
		title: 'My old portfolio',
		imgSrc: '/static/old-portfolio-logo.svg',
		imgWidth: 120,
		chipLabel: 'Playful design',
		url: 'https://adambalu-colorful.vercel.app'
	},
	{
		title: 'BookHub',
		imgSrc: '/static/bookhub-logo.svg',
		imgWidth: 100,
		chipLabel: 'School project',
		url: 'https://pv179-bookhub.dyn.cloud.e-infra.cz/'
	},
	{
		title: 'Expedition 33 checklist',
		imgSrc: '/static/expedition33-logo.svg',
		imgWidth: 120,
		chipLabel: 'Completionist tracker',
		url: '/expedition-33'
	}
];
