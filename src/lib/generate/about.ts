import type { ResumeData } from '$lib/types/resume';
import type { Locale } from '$lib/i18n/messages';
import { artifactStrings, fill } from './i18n';

export const buildAboutSummary = (data: ResumeData, locale: Locale = 'en'): string => {
	const { personalInfo, experience, skills } = data;
	const strings = artifactStrings(locale);
	const role = experience[0]?.position.trim() || strings.defaultRole;
	const company = experience[0]?.company.trim();
	const topSkills = skills
		.flatMap((s) => s.items.split(','))
		.map((s) => s.trim())
		.filter(Boolean)
		.slice(0, 6)
		.join(', ');

	const vars: Record<string, string> = { role };
	if (personalInfo.address.trim()) {
		vars.address = fill(strings.about.located, { address: personalInfo.address.trim() });
	}
	const parts = [fill(strings.about.first, vars) + '.'];
	if (company) parts.push(fill(strings.about.current, { role, company }));
	if (topSkills) parts.push(fill(strings.about.worksWith, { skills: topSkills }));
	parts.push(strings.about.cta);
	return parts.join(' ');
};