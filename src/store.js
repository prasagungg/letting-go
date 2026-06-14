import { writable } from 'svelte/store';

export const currentPhase = writable(0);
export const message = writable('');
