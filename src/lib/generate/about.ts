import type { ResumeData } from '$lib/types/resume';

export const buildAboutSummary = (data: ResumeData): string => {
	const { personalInfo, experience, skills } = data;
	const role = experience[0]?.position.trim() || 'developer';
	const company = experience[0]?.company.trim();
	const topSkills = skills
		.flatMap((s) => s.items.split(','))
		.map((s) => s.trim())
		.filter(Boolean)
		.slice(0, 6)
		.join(', ');

	const parts = [
		`I'm a ${role}${personalInfo.address.trim() ? ` based in ${personalInfo.address.trim()}` : ''}.`,
	];
	if (company) parts.push(`Currently working as ${role} at ${company}.`);
	if (topSkills) parts.push(`I work with ${topSkills}.`);
	parts.push('Check out my projects below and feel free to reach out.');
	return parts.join(' ');
};