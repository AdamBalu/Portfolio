'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';

import { UnderlinedText } from '@/components/common/underlined-text';
import { card, leave, rise } from '@/components/projects/entrance';
import { companies, type WorkProject } from '@/data/work-projects';

const SLIDE = { type: 'spring', stiffness: 420, damping: 34 } as const;

const CARD =
	'h-full rounded-2xl border border-primary dark:border-dark-card-border bg-primary-lightest dark:bg-gradient-to-b dark:from-dark-card dark:to-dark-card-dark p-4 sm:p-5 flex flex-col gap-2 transition-colors duration-300';

const WorkCard = ({ project }: { project: WorkProject }) => {
	const stack = (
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
	);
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
			{project.highlights ? (
				// A case study takes the whole row: the story and stack on the left,
				// what it does on the right.
				<div className="flex-1 grid gap-4 lg:grid-cols-2 lg:gap-8">
					<div className="flex flex-col gap-3">
						<p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
							{project.description}
						</p>
						{stack}
					</div>
					<ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
						{project.highlights.map(highlight => (
							<li key={highlight} className="flex gap-2">
								<span
									aria-hidden="true"
									className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary-shadow dark:bg-primary-dark"
								/>
								{highlight}
							</li>
						))}
					</ul>
				</div>
			) : (
				<p className="flex-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
					{project.description}
				</p>
			)}
			{!project.highlights && stack}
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
							className={`relative isolate flex flex-col sm:flex-row items-center gap-1 sm:gap-3 rounded-2xl sm:rounded-full border p-2 sm:py-1.5 sm:pl-1.5 sm:pr-5 min-w-0 text-center sm:text-left transition-colors duration-300 ${
								selected
									? 'border-primary-shadow dark:border-dark-card-border'
									: 'border-transparent hover:bg-primary-lightest/70 dark:hover:bg-dark-card/60'
							}`}
						>
							{/* One highlight shared by all tabs, so it slides across on a
							    switch instead of blinking from one to the other. */}
							{selected && (
								<motion.span
									layoutId="work-tab-highlight"
									className="absolute inset-0 -z-10 rounded-2xl sm:rounded-full bg-primary-lightest dark:bg-dark-card"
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
								<span
									aria-hidden="true"
									className="material-symbols-outlined flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-primary dark:bg-dark-card-border !text-xl text-slate-800 dark:text-slate-100"
								>
									{icon}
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

			<div
				id="work-panel"
				role="tabpanel"
				aria-labelledby={`work-tab-${company.id}`}
				className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
			>
				{/* popLayout lifts the leaving company's cards out of flow, so the
				    new set takes the grid at once instead of waiting below them. */}
				<AnimatePresence mode="popLayout">
					{company.projects.map((project, index) => (
						<motion.div
							key={`${company.id}-${project.title}`}
							className={`h-full ${project.highlights ? 'sm:col-span-2 lg:col-span-3 xl:col-span-4' : ''}`}
							variants={card}
							custom={index}
							exit={leave}
						>
							<WorkCard project={project} />
						</motion.div>
					))}
				</AnimatePresence>
			</div>
		</motion.div>
	);
};
