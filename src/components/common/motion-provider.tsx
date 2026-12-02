'use client';
import { MotionConfig } from 'framer-motion';
import { type ReactNode } from 'react';

import { useMediaQuery } from './use-media-query';

// One place for the scroll-reveal sections to honour prefers-reduced-motion.
export const MotionProvider = ({ children }: { children: ReactNode }) => (
	<MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export const usePrefersReducedMotion = () =>
	useMediaQuery('(prefers-reduced-motion: reduce)');
