import { messages, type Locale, type MessageKey } from './messages';

const STORAGE_KEY = 'cv-lang';

const detectLocale = (): Locale => {
	if (typeof document !== 'undefined') {
		const lang = document.documentElement.lang;
		if (lang === 'es') return 'es';
		if (lang === 'en') return 'en';
	}
	if (typeof navigator !== 'undefined' && navigator.language.startsWith('es')) return 'es';
	return 'en';
};

class LocaleState {
	locale = $state<Locale>(detectLocale());

	setLocale(locale: Locale): void {
		this.locale = locale;
		if (typeof document !== 'undefined') document.documentElement.lang = locale;
		if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, locale);
	}
}

export const localeState = new LocaleState();

export const t = (key: MessageKey, vars?: Record<string, string | number>): string => {
	let text: string = messages[localeState.locale][key];
	if (vars) {
		for (const [name, value] of Object.entries(vars)) {
			text = text.replaceAll(`{${name}}`, String(value));
		}
	}
	return text;
};
