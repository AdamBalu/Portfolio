'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';

import { UnderlinedText } from '@/components/common/underlined-text';
import { useMediaQuery } from '@/components/common/use-media-query';
import { card, leave, rise } from '@/components/projects/entrance';
import { companies, type WorkProject } from '@/data/work-projects';

// A glide with no overshoot: a bouncing highlight pokes past the tab's
// edges and back, which reads as the tab flickering.
const SLIDE = { duration: 0.35, ease: [0.22, 1, 0.36, 1] } as const;

const GRID =
	'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3';

const CARD =
	'h-full rounded-2xl border border-primary dark:border-dark-card-border bg-primary-lightest dark:bg-gradient-to-b dark:from-dark-card dark:to-dark-card-dark p-4 sm:p-5 flex flex-col gap-2 transition-colors duration-300';

const WorkCard = ({ project }: { project: WorkProject }) => {
	const body = (
		<>
			{/* The date sits above the title rather than beside it, so a long
			    title keeps the full card width in the four-column grid. */}
			<div className="flex flex-col gap-0.5">
				{/* A card without a label keeps an empty line in its place from two
				    columns up, so titles stay level across a row. */}
				<span
					aria-hidden={!project.meta}
					className={`text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 ${project.meta ? '' : 'hidden sm:block'}`}
				>
					{project.meta ?? '\u00a0'}
				</span>
				<h3 className="text-base sm:text-lg font-bold leading-snug text-slate-800 dark:text-slate-200">
					{project.title}
				</h3>
			</div>
			<p className="flex-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
				{project.description}
			</p>
			<ul className="flex flex-wrap gap-1.5 pt-1">
				{project.tech.map(tech => (
					<li
						key={tech}
						className="rounded-md border border-primary-shadow/40 dark:border-dark-card-border px-2 py-0.5 text-[11px] font-mono text-slate-600 dark:text-slate-300"
					>
						{tech}
					</li>
				))}
			</ul>
			{project.url && (
				<span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary-shadow dark:text-primary-dark">
					Visit the site
					<span
						aria-hidden="true"
						className="material-symbols-outlined !text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					>
						arrow_outward
					</span>
				</span>
			)}
		</>
	);

	// Only the few projects with a public page are links; the rest are plain
	// cards, so nothing invites a click that leads nowhere.
	return project.url ? (
		<a
			href={project.url}
			target="_blank"
			rel="noopener noreferrer"
			className={`${CARD} group hover:bg-primary-lighter dark:hover:bg-dark-hovered`}
		>
			{body}
		</a>
	) : (
		<div className={CARD}>{body}</div>
	);
};

export const WorkSection = () => {
	const [active, setActive] = useState(companies[0].id);
	const company = companies.find(({ id }) => id === active) ?? companies[0];
	const root = useRef<HTMLDivElement>(null);
	// Same trigger as the projects grid: an `animate` label rather than
	// whileInView, so the cards that mount on a company switch play the
	// entrance as well.
	const inView = useInView(root, { once: true, margin: '0px 0px -20% 0px' });
	// Tabs are pills from the sm breakpoint and rounded squares below it.
	const pill = useMediaQuery('(min-width: 640px)');

	return (
		<motion.div
			ref={root}
			className="w-full max-w-6xl mx-auto px-4"
			initial="hidden"
			animate={inView ? 'visible' : 'hidden'}
		>
			<motion.div variants={rise}>
				<UnderlinedText
					text="Where I've worked"
					subText="client projects from my jobs"
					className="ml-1 mb-6"
				/>
			</motion.div>

			<motion.div
				role="tablist"
				aria-label="Company"
				className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 sm:gap-3 mb-5 sm:mb-6"
				variants={rise}
			>
				{companies.map(({ id, name, role, years, logo, icon }) => {
					const selected = id === active;
					return (
						<button
							key={id}
							type="button"
							role="tab"
							id={`work-tab-${id}`}
							aria-selected={selected}
							aria-controls="work-panel"
							onClick={() => setActive(id)}
							className={`relative isolate flex flex-col sm:flex-row items-center gap-1 sm:gap-3 rounded-2xl sm:rounded-full border border-transparent p-2 sm:py-1.5 sm:pl-1.5 sm:pr-5 min-w-0 text-center sm:text-left transition-colors duration-300 ${
								selected
									? ''
									: 'hover:bg-primary-lightest/70 dark:hover:bg-dark-card/60'
							}`}
						>
							{/* One highlight shared by all tabs, so it slides across on a
							    switch instead of blinking from one to the other. The border
							    is part of it, so fill and outline always move together, and
							    the radius is a style value so Framer keeps the corners
							    round while the highlight stretches between tab widths. */}
							{selected && (
								<motion.span
									layoutId="work-tab-highlight"
									className="absolute inset-0 -z-10 border border-primary-shadow dark:border-dark-card-border bg-primary-lightest dark:bg-dark-card"
									style={{ borderRadius: pill ? 9999 : 16 }}
									transition={SLIDE}
								/>
							)}
							{logo ? (
								<Image
									src={logo}
									alt=""
									width={40}
									height={40}
									className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover bg-white"
								/>
							) : (
								// The icon font's stylesheet loads after Tailwind and sets the glyph
								// to inline-block, which would beat `flex` on the same element, so the
								// circle that centres it is a separate wrapper.
								<span
									aria-hidden="true"
									className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-primary dark:bg-dark-card-border text-slate-800 dark:text-slate-100"
								>
									<span className="material-symbols-outlined !text-xl">
										{icon}
									</span>
								</span>
							)}
							<span className="flex flex-col leading-tight">
								<span className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200">
									{name}
								</span>
								{/* Phones show the name only, so all three tabs fit on one row. */}
								<span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400">
									{years ? `${role} · ${years}` : role}
								</span>
							</span>
						</button>
					);
				})}
			</motion.div>

			{/* Every company's cards share one grid cell. The ones not shown are
			    invisible and inert and only hold the height, so the cell is always as
			    tall as the longest list and switching tabs never moves the page below. */}
			<div className="grid">
				{companies.map(({ id, projects }) => (
					<div
						key={id}
						aria-hidden="true"
						inert
						className={`invisible [grid-area:1/1] ${GRID}`}
					>
						{projects.map(project => (
							<div key={project.title} className="h-full">
								<WorkCard project={project} />
							</div>
						))}
					</div>
				))}
				<div
					id="work-panel"
					role="tabpanel"
					aria-labelledby={`work-tab-${company.id}`}
					className={`relative self-start [grid-area:1/1] ${GRID}`}
				>
					{/* popLayout lifts the leaving company's cards out of flow, so the
					    new set takes the grid at once instead of waiting below them. */}
					<AnimatePresence mode="popLayout">
						{company.projects.map((project, index) => (
							<motion.div
								key={`${company.id}-${project.title}`}
								className="h-full"
								variants={card}
								custom={index}
								exit={leave}
							>
								<WorkCard project={project} />
							</motion.div>
						))}
					</AnimatePresence>
				</div>
			</div>
		</motion.div>
	);
};
