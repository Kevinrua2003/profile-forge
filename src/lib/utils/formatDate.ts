import { localeState, t } from '$lib/i18n/locale.svelte';

export const formatDate = (dateString: string): string => {
	if (!dateString) return '';

	const date = new Date(dateString + '-01');
	const options: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' };

	return date.toLocaleDateString(localeState.locale, options);
};

export const formatDateRange = (
	startDate: string,
	endDate: string,
	current?: boolean,
): string => {
	const start = formatDate(startDate);
	const end = current ? t('present') : formatDate(endDate);

	if (!start && !end) return '';
	if (!start) return end;
	if (!end) return start;

	return `${start} \u2013 ${end}`;
};

export const generateId = (): string => {
	return Math.random().toString(36).substring(2, 9);
};