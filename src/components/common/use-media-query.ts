'use client';
import { useSyncExternalStore } from 'react';

// Reads a media query directly: false in the server snapshot, so the markup
// hydrates identically, then the real value, kept in sync as it changes.
export const useMediaQuery = (query: string) =>
	useSyncExternalStore(
		onChange => {
			const list = window.matchMedia(query);
			list.addEventListener('change', onChange);
			return () => list.removeEventListener('change', onChange);
		},
		() => window.matchMedia(query).matches,
		() => false
	);
