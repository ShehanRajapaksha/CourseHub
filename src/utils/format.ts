export const formatCapacity = (enrolled: number, max: number): string => `${enrolled}/${max} seats`;

export const formatRating = (rating: number): string => `${rating.toFixed(1)} ★`;

export const formatDuration = (weeks: number): string => `${weeks} week${weeks === 1 ? "" : "s"}`;
