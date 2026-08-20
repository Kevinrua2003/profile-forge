import type { Locale } from '$lib/i18n/messages';

export interface ArtifactStrings {
	skills: string;
	projects: string;
	experience: string;
	education: string;
	awards: string;
	present: string;
	defaultRole: string;
	portfolio: string;
	headerHi: string;
	footer: string;
	gpa: string;
	coursework: string;
	about: {
		first: string;
		located: string;
		current: string;
		worksWith: string;
		cta: string;
	};
}

const en: ArtifactStrings = {
	skills: 'Skills',
	projects: 'Projects',
	experience: 'Experience',
	education: 'Education',
	awards: 'Awards',
	present: 'Present',
	defaultRole: 'Software Developer',
	portfolio: 'Portfolio',
	headerHi: "Hi, I'm {name} 👋",
	footer: 'Built with ProfileForge',
	gpa: 'GPA: ',
	coursework: 'Relevant coursework: ',
	about: {
		first: "I'm a {role}",
		located: ' based in {address}',
		current: 'Currently working as {role} at {company}.',
		worksWith: 'I work with {skills}.',
		cta: 'Check out my projects below and feel free to reach out.',
	},
};

const es: ArtifactStrings = {
	skills: 'Habilidades',
	projects: 'Proyectos',
	experience: 'Experiencia',
	education: 'Educación',
	awards: 'Premios',
	present: 'Actual',
	defaultRole: 'Desarrollador de software',
	portfolio: 'Portafolio',
	headerHi: 'Hola, soy {name} 👋',
	footer: 'Creado con ProfileForge',
	gpa: 'GPA: ',
	coursework: 'Cursos relevantes: ',
	about: {
		first: 'Soy {role}',
		located: ' con base en {address}',
		current: 'Actualmente trabajo como {role} en {company}.',
		worksWith: 'Trabajo con {skills}.',
		cta: 'Mira mis proyectos abajo y no dudes en contactarme.',
	},
};

const DICT: Record<Locale, ArtifactStrings> = { en, es };

export const artifactStrings = (locale: Locale): ArtifactStrings => DICT[locale];

export const fill = (template: string, vars: Record<string, string>): string => {
	let out = template;
	for (const [name, value] of Object.entries(vars)) {
		out = out.replaceAll(`{${name}}`, value);
	}
	return out;
};