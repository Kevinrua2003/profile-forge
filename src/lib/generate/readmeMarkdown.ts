import type { ResumeData } from '$lib/types/resume';
import { buildAboutSummary } from './about';

const escMd = (s: string): string => s.replace(/[\\`*_[\]<>#|]/g, (c) => `\\${c}`);

export const buildReadmeMarkdown = (data: ResumeData): string => {
	const { personalInfo, education, experience, projects, skills, awards } = data;
	const sections: string[] = [];

	sections.push(`# Hi, I'm ${escMd(personalInfo.fullName) || 'there'} 👋`);
	sections.push('');
	sections.push(buildAboutSummary(data));
	sections.push('');
	sections.push('---');
	sections.push('');

	const contact: string[] = [];
	if (personalInfo.email) contact.push(`📧 **Email:** ${escMd(personalInfo.email)}`);
	if (personalInfo.linkedin) contact.push(`💼 **LinkedIn:** ${escMd(personalInfo.linkedin)}`);
	if (personalInfo.github) contact.push(`🐙 **GitHub:** ${escMd(personalInfo.github)}`);
	if (personalInfo.portfolio) contact.push(`🌐 **Portfolio:** ${escMd(personalInfo.portfolio)}`);
	if (contact.length) {
		sections.push('## 📫 Let\'s connect');
		sections.push('');
		sections.push(...contact);
		sections.push('');
	}

	if (skills.length) {
		sections.push('## 🛠️ Skills');
		sections.push('');
		for (const skill of skills) {
			sections.push(`- **${escMd(skill.category)}:** ${escMd(skill.items)}`);
		}
		sections.push('');
	}

	if (experience.length) {
		sections.push('## 💼 Experience');
		sections.push('');
		for (const exp of experience) {
			sections.push(`### ${escMd(exp.position)} — ${escMd(exp.company)}`);
			if (exp.startDate || exp.endDate) {
				sections.push(`*${escMd(exp.startDate)} — ${exp.current ? 'Present' : escMd(exp.endDate)}*`);
			}
			const bullets = exp.bullets.map((b) => b.value.trim()).filter(Boolean);
			if (bullets.length) {
				sections.push('');
				sections.push(...bullets.map((b) => `- ${escMd(b)}`));
			}
			sections.push('');
		}
	}

	if (projects.length) {
		sections.push('## 🚀 Projects');
		sections.push('');
		for (const prj of projects) {
			const link = prj.link ? ` ([link](${prj.link}))` : '';
			sections.push(`- **${escMd(prj.name)}**${link}`);
			if (prj.tech) sections.push(`  - *${escMd(prj.tech)}*`);
			if (prj.description) sections.push(`  - ${escMd(prj.description)}`);
		}
		sections.push('');
	}

	if (education.length) {
		sections.push('## 🎓 Education');
		sections.push('');
		for (const edu of education) {
			sections.push(`### ${escMd(edu.degree)} — ${escMd(edu.institution)}`);
			if (edu.startDate || edu.endDate) {
				sections.push(`*${escMd(edu.startDate)} — ${edu.current ? 'Present' : escMd(edu.endDate)}*`);
			}
			if (edu.gpa) sections.push(`- GPA: ${escMd(edu.gpa)}`);
			if (edu.honors) sections.push(`- ${escMd(edu.honors)}`);
			sections.push('');
		}
	}

	if (awards.length) {
		sections.push('## 🏆 Awards');
		sections.push('');
		for (const award of awards) {
			sections.push(`- **${escMd(award.title)}** — ${escMd(award.issuer)}${award.date ? ` (${escMd(award.date)})` : ''}`);
			if (award.description) sections.push(`  - ${escMd(award.description)}`);
		}
		sections.push('');
	}

	return sections.join('\n');
};