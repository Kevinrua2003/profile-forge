import type { ResumeData, Skill, Experience, Project, Education, Award } from '$lib/types/resume';
import { buildAboutSummary } from './about';
import { skillBadge } from './skillIcons';

const esc = (s: string): string =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const safeUrl = (u: string): string => {
	const t = u.trim();
	if (/^(https?:\/\/|mailto:)/i.test(t)) return esc(t);
	if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(t)) return esc(`https://${t}`);
	return '#';
};

const PALETTE = [
	'#2f81f7',
	'#3fb950',
	'#a371f7',
	'#d29922',
	'#f778ba',
	'#56d4dd',
	'#f2cc60',
	'#ff7b72',
	'#6657ff',
	'#00a67d',
	'#e6224a',
	'#26a641',
];

const hashIdx = (s: string): number =>
	[...s].reduce((acc, c) => acc + c.charCodeAt(0), 0) % PALETTE.length;

const splitItems = (s: string): string[] =>
	s
		.split(',')
		.map((i) => i.trim())
		.filter(Boolean);

const heading = (emoji: string, title: string, color: string): string =>
	`<h2 align="center" style="color:${color}">${emoji} ${title}</h2>`;

const dateRange = (start: string, end: string, current: boolean): string => {
	if (!start && !end) return '';
	return `${esc(start || '…')} — ${current ? 'Present' : esc(end || '…')}`;
};

const bulletsList = (bullets: { value: string }[]): string => {
	const items = bullets.map((b) => b.value.trim()).filter(Boolean);
	if (!items.length) return '';
	return `\n<ul style="margin:4px 0 20px;padding-left:22px">\n${items.map((b) => `  <li style="margin:2px 0">${esc(b)}</li>`).join('\n')}\n</ul>`;
};

const tableRow = (left: string, right = ''): string =>
	`<table align="center" width="100%" cellpadding="0" cellspacing="0" border="0">\n<tr>\n  <td>${left}</td>\n  ${
		right ? `<td align="right" style="color:#6a737d;white-space:nowrap;vertical-align:top">${right}</td>` : ''
	}\n</tr>\n</table>`;

const buildHeader = (data: ResumeData): string => {
	const { personalInfo } = data;
	const contact: string[] = [];
	if (personalInfo.email) contact.push(`<a href="mailto:${esc(personalInfo.email)}">📧 ${esc(personalInfo.email)}</a>`);
	if (personalInfo.phone) contact.push(`📞 ${esc(personalInfo.phone)}`);
	if (personalInfo.linkedin) contact.push(`<a href="${safeUrl(personalInfo.linkedin)}">💼 LinkedIn</a>`);
	if (personalInfo.github) contact.push(`<a href="${safeUrl(personalInfo.github)}">🐙 GitHub</a>`);
	if (personalInfo.portfolio) contact.push(`<a href="${safeUrl(personalInfo.portfolio)}">🌐 Portfolio</a>`);
	const sep = ' <span style="color:#6a737d">•</span> ';

	return [
		'<div align="center">',
		`<h1>Hi, I'm ${esc(personalInfo.fullName.trim() || 'there')} 👋</h1>`,
		`<p style="font-size:15px;max-width:640px;margin:8px auto">${esc(buildAboutSummary(data))}</p>`,
		`<p>${contact.join(sep)}</p>`,
		'</div>',
	].join('\n');
};

const buildSkills = (skills: Skill[]): string[] => {
	if (!skills.length) return [];
	const out = [heading('🛠️', 'Skills', '#2f81f7'), ''];
	for (const skill of skills) {
		const c = PALETTE[hashIdx(skill.category || 'skills')];
		out.push(
			`<table align="center" width="100%" cellpadding="0" cellspacing="0" border="0">\n<tr>\n  <td style="padding:4px 0;vertical-align:top;width:200px"><span style="color:${c};font-weight:700">${esc(skill.category)}</span></td>\n  <td style="padding:4px 0">${splitItems(skill.items).map((s) => skillBadge(s, 22)).join(' ')}</td>\n</tr>\n</table>`,
		);
	}
	out.push('');
	return out;
};

const buildExperience = (experience: Experience[]): string[] => {
	if (!experience.length) return [];
	const out = [heading('💼', 'Experience', '#d29922'), ''];
	for (const exp of experience) {
		const meta = dateRange(exp.startDate, exp.endDate, exp.current);
		out.push(tableRow(`<strong>${esc(exp.position)}</strong><br/><span style="color:#6a737d">${esc(exp.company)}</span>` + (exp.location ? `<br/><span style="color:#8b949e;font-size:13px">📍 ${esc(exp.location)}</span>` : ''), meta));
		out.push(bulletsList(exp.bullets));
	}
	return out;
};

const buildProjects = (projects: Project[]): string[] => {
	if (!projects.length) return [];
	const out = [heading('🚀', 'Projects', '#3fb950'), ''];
	for (const prj of projects) {
		const name = prj.link ? `<strong>${esc(prj.name)}</strong> — <a href="${safeUrl(prj.link)}">🔗 link</a>` : `<strong>${esc(prj.name)}</strong>`;
		const tech = prj.tech ? splitItems(prj.tech).map(skillBadge).join(' ') : '';
		const c = PALETTE[hashIdx('skills')];
		out.push(`<p style="margin:2px 0"><span style="color:${c};font-weight:700">${name}</span> ${tech}</p>`);
		if (prj.description) {
			out.push(`<p style="margin:2px 0 16px;color:#57606a">${esc(prj.description)}</p>`);
		}
	}
	return out;
};

const buildEducation = (education: Education[]): string[] => {
	if (!education.length) return [];
	const out = [heading('🎓', 'Education', '#a371f7'), ''];
	for (const edu of education) {
		const title = [edu.degree, edu.field].filter(Boolean).join(' — ');
		out.push(tableRow(`<strong>${esc(title)}</strong><br/><span style="color:#6a737d">${esc(edu.institution)}</span>` + (edu.location ? `<br/><span style="color:#8b949e;font-size:13px">📍 ${esc(edu.location)}</span>` : ''), dateRange(edu.startDate, edu.endDate, edu.current)));
		const details = [
			edu.gpa ? `GPA: ${esc(edu.gpa)}` : '',
			edu.honors ? esc(edu.honors) : '',
			edu.relevantCoursework ? `Relevant coursework: ${esc(edu.relevantCoursework)}` : '',
		].filter(Boolean);
		const detailItems = [...details.map((d) => `<li style="margin:2px 0">${d}</li>`), ...edu.bullets.map((b) => b.value.trim()).filter(Boolean).map((b) => `<li style="margin:2px 0">${esc(b)}</li>`)];
		if (detailItems.length) {
			out.push(`\n<ul style="margin:4px 0 20px;padding-left:22px">\n${detailItems.join('\n')}\n</ul>`);
		}
	}
	return out;
};

const buildAwards = (awards: Award[]): string[] => {
	if (!awards.length) return [];
	const out = [heading('🏆', 'Awards', '#f778ba'), ''];
	for (const award of awards) {
		const title = [
			`<strong>${esc(award.title)}</strong>`,
			award.issuer ? esc(award.issuer) : '',
			award.date ? `<span style="color:#6a737d">${esc(award.date)}</span>` : '',
		]
			.filter(Boolean)
			.join(' — ');
		const desc = award.description ? `\n<ul style="margin:2px 0"><li>${esc(award.description)}</li></ul>` : '';
		out.push(`<ul style="margin:4px 0;padding-left:22px">\n  <li style="margin:4px 0">${title}${desc}</li>\n</ul>`);
	}
	return out;
};

export const buildReadmeMarkdown = (data: ResumeData): string => {
	const groups = [
		buildHeader(data),
		buildSkills(data.skills).join('\n'),
		buildExperience(data.experience).join('\n'),
		buildProjects(data.projects).join('\n'),
		buildEducation(data.education).join('\n'),
		buildAwards(data.awards).join('\n'),
	].filter((g) => g.trim() !== '');
	return groups.join('\n\n<hr/>\n\n');
};