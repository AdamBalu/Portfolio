'use client';
import Image from 'next/image';
import { Box, Card } from '@mui/material';

import { Chip } from '@/components/projects/chip';

import styles from './styles.module.css';

type BigProjectCardProps = {
	title: string;
	description: string;
	imgSrc: string;
	imgWidth: number;
	url: string;
	storeUrl?: string;
	borderColor?: string;
	chipColor?: 'emerald' | 'blue' | 'purple' | 'amber' | 'pink' | 'teal';
	chipLabels: string[];
};

export const BigProjectCard = ({
	title,
	description,
	imgSrc,
	imgWidth,
	url,
	storeUrl,
	borderColor = 'border-primary',
	chipColor = 'emerald',
	chipLabels
}: BigProjectCardProps) => (
	<Box className="rounded-2xl transition-all duration-100 dark:hover:shadow-[0_0_15px_15px_#192C65] dark:border border-dark-card-border hover:border-transparent h-full">
		<Box className={styles.cardHoverBorderEffect}>
			<Card
				elevation={0}
				onClick={() => open(url)}
				className="transition-transform duration-500 !bg-primary-lightest hover:!bg-primary-lighter dark:bg-gradient-to-b dark:!from-dark-card dark:!to-dark-card-dark
				 cursor-pointer p-3 sm:p-6 border border-primary hover:border-card-hovered dark:border-none flex flex-col group relative
			  h-full w-full scale-[0.99] hover:scale-1 !rounded-2xl"
			>
				<h2
					className={`text-2xl font-bold mb-1 sm:mb-4 text-slate-800 dark:text-slate-200 border-b-2 pb-1 sm:pb-2 ${borderColor}`}
				>
					<span className="duration-200 flex flex-row justify-between items-center">
						<h3 className="text-xl sm:text-2xl">{title}</h3>
						<Image
							src={imgSrc}
							alt={title}
							width={imgWidth}
							height={30}
							sizes="100vw"
						/>
					</span>
				</h2>

				<div className="flex-1 flex flex-col">
					<p className="text-slate-600 dark:text-slate-400 flex-1 text-xs sm:text-base">
						{description}
					</p>
					<div className="flex gap-2 mt-4 flex-wrap justify-start">
						{chipLabels.map(label => (
							<Chip key={label} color={chipColor}>
								{label}
							</Chip>
						))}
						{/* The card opens the website; the store listing is its own link,
						    so its click must not also reach the card. */}
						{storeUrl && (
							<a
								href={storeUrl}
								target="_blank"
								rel="noopener noreferrer"
								onClick={event => event.stopPropagation()}
								className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-white/10 transition-colors"
							>
								<Image
									src="/static/google-play.png"
									alt=""
									width={14}
									height={14}
								/>
								Google Play
							</a>
						)}
					</div>
				</div>

				{/*<Button*/}
				{/*	className="absolute bottom-4 right-4 bg-card dark:bg-secondary z-1 opacity-0 group-hover:opacity-100 duration-100 p-1 rounded-md"*/}
				{/*	onClick={() => open(url)}*/}
				{/*>*/}
				{/*	<Image*/}
				{/*		src="/static/globe.svg"*/}
				{/*		alt="visit"*/}
				{/*		className="h-auto"*/}
				{/*		width={32}*/}
				{/*		height={32}*/}
				{/*	/>*/}
				{/*</Button>*/}
			</Card>
		</Box>
	</Box>
);
