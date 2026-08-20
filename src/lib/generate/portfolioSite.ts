import type { ResumeData } from '$lib/types/resume';
import type { Locale } from '$lib/i18n/messages';
import { buildAboutSummary } from './about';
import { artifactStrings } from './i18n';
import { esc } from './encode';
import { groupSkills, skillBadge } from './skillIcons';

const contactLinks = (data: ResumeData): string => {
	const { email, linkedin, github, portfolio, phone } = data.personalInfo;
	const items: { label: string; href: string }[] = [];
	if (email) items.push({ label: email, href: `mailto:${email}` });
	if (linkedin) items.push({ label: linkedin, href: `https://${linkedin.replace(/^https?:\/\//, '')}` });
	if (github) items.push({ label: github, href: `https://${github.replace(/^https?:\/\//, '')}` });
	if (portfolio) items.push({ label: portfolio, href: `https://${portfolio.replace(/^https?:\/\//, '')}` });
	if (phone) items.push({ label: phone, href: `tel:${phone}` });
	return items
		.map(
			(item) =>
				`<a class="chip" href="${esc(item.href)}" target="_blank" rel="noopener">${esc(item.label)}</a>`,
		)
		.join('');
};

export const buildPortfolioCss = (): string => `
:root {
	--navy: #1e3a5f;
	--navy-fg: #f0f6ff;
	--teal: #2563eb;
	--ink: #1a2332;
	--ink-soft: #475569;
	--line: #d4dce8;
	--bg: #f7fafd;
	--paper: #ffffff;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; color: var(--ink); background: var(--bg); line-height: 1.6; }
a { color: var(--teal); text-decoration: none; }
a:hover { text-decoration: underline; }
.hero { background: var(--navy); color: var(--navy-fg); padding: 4rem 2rem; text-align: center; }
.hero h1 { font-size: 2.75rem; letter-spacing: -0.02em; }
.hero .tagline { margin-top: 0.5rem; font-size: 1.25rem; color: #c9d6e8; }
.hero .links { margin-top: 1.5rem; display: flex; gap: 0.5rem; flex-wrap: wrap; justify-content: center; }
.chip { background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25); color: var(--navy-fg); padding: 0.35rem 0.85rem; border-radius: 999px; font-size: 0.85rem; }
.chip:hover { background: rgba(255,255,255,0.22); text-decoration: none; }
.container { max-width: 72rem; margin: 0 auto; padding: 0 1.5rem; }
section { padding: 3rem 1.5rem; }
section:nth-of-type(even) { background: var(--paper); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
h2 { font-size: 1.5rem; margin-bottom: 1.5rem; color: var(--navy); letter-spacing: -0.01em; }
.about { max-width: 46rem; color: var(--ink-soft); }
.skill-row { display: flex; align-items: baseline; gap: 1rem; padding: 0.4rem 0; }
.skill-cat { width: 12rem; flex-shrink: 0; font-weight: 700; color: var(--navy); }
.skill-items { display: flex; flex-wrap: wrap; align-items: center; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr)); gap: 1.25rem; }
.card { background: var(--paper); border: 1px solid var(--line); border-radius: 0.75rem; padding: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem; box-shadow: 0 1px 2px rgba(26,35,50,0.05); }
.card h3 { font-size: 1.1rem; }
.card .meta { color: var(--ink-soft); font-size: 0.9rem; }
.card .tags { display: flex; flex-wrap: wrap; gap: 0.35rem; }
.entry { margin-bottom: 1.5rem; }
.entry h3 { font-size: 1.1rem; }
.entry .meta { color: var(--ink-soft); font-size: 0.9rem; margin-top: 0.15rem; }
.entry ul { margin: 0.5rem 0 0 1.25rem; color: var(--ink-soft); }
.footer { text-align: center; padding: 2rem 1rem; color: var(--ink-soft); font-size: 0.9rem; }
`;

const dateRange = (start: string, end: string, current: boolean, present: string): string =>
	[start, current ? present : end].filter(Boolean).join(' — ');

const experienceSection = (data: ResumeData, strings: ReturnType<typeof artifactStrings>): string => {
	const list = data.experience
		.map(
			(exp) => `
			<div class="entry">
				<h3>${esc(exp.position)} — ${esc(exp.company)}</h3>
				<div class="meta">${esc([exp.location, dateRange(exp.startDate, exp.endDate, exp.current, strings.present)].filter(Boolean).join(' · '))}</div>
				<ul>${exp.bullets.filter((b) => b.value.trim()).map((b) => `<li>${esc(b.value)}</li>`).join('')}</ul>
			</div>`,
		)
		.join('');
	return `<section class="container"><h2>${esc(strings.experience)}</h2>${list}</section>`;
};

const projectsSection = (data: ResumeData, strings: ReturnType<typeof artifactStrings>): string => {
	const cards = data.projects
		.map(
			(prj) => `
			<div class="card">
				<h3>${esc(prj.name)}${prj.link ? ` <a href="${esc(prj.link)}" target="_blank" rel="noopener">↗</a>` : ''}</h3>
				${prj.tech ? `<div class="tags">${prj.tech.split(',').map((t) => skillBadge(t, 16, { inline: true })).join('')}</div>` : ''}
				${prj.description ? `<p class="meta">${esc(prj.description)}</p>` : ''}
			</div>`,
		)
		.join('');
	return `<section class="container"><h2>${esc(strings.projects)}</h2><div class="grid">${cards}</div></section>`;
};

const educationSection = (data: ResumeData, strings: ReturnType<typeof artifactStrings>): string => {
	const list = data.education
		.map(
			(edu) => `
			<div class="entry">
				<h3>${esc(edu.degree)} — ${esc(edu.institution)}</h3>
				<div class="meta">${esc([edu.location, dateRange(edu.startDate, edu.endDate, edu.current, strings.present)].filter(Boolean).join(' · '))}</div>
				${edu.gpa ? `<div class="meta">${esc(strings.gpa)}${esc(edu.gpa)}</div>` : ''}
				${edu.honors ? `<div class="meta">${esc(edu.honors)}</div>` : ''}
			</div>`,
		)
		.join('');
	return `<section class="container"><h2>${esc(strings.education)}</h2>${list}</section>`;
};

const awardsSection = (data: ResumeData, strings: ReturnType<typeof artifactStrings>): string => {
	const list = data.awards
		.map(
			(award) => `
			<div class="entry">
				<h3>${esc(award.title)}${award.date ? ` <span class="meta">(${esc(award.date)})</span>` : ''}</h3>
				${award.issuer ? `<div class="meta">${esc(award.issuer)}</div>` : ''}
				${award.description ? `<p class="meta">${esc(award.description)}</p>` : ''}
			</div>`,
		)
		.join('');
	return `<section class="container"><h2>${esc(strings.awards)}</h2>${list}</section>`;
};

const skillsSection = (data: ResumeData, strings: ReturnType<typeof artifactStrings>): string => {
	const rows = groupSkills(data.skills)
		.map(
			({ category, items }) => `
			<div class="skill-row">
				<span class="skill-cat">${esc(category)}</span>
				<span class="skill-items">${items.map((s) => skillBadge(s, 22, { inline: true })).join('')}</span>
			</div>`,
		)
		.join('');
	return `<section class="container"><h2>${esc(strings.skills)}</h2>${rows}</section>`;
};

export const buildPortfolioBody = (data: ResumeData, locale: Locale = 'en'): string => {
	const { personalInfo } = data;
	const strings = artifactStrings(locale);
	const tagline = data.experience[0]?.position.trim() || strings.defaultRole;
	return `
	<header class="hero">
		<h1>${esc(personalInfo.fullName)}</h1>
		<p class="tagline">${esc(tagline)}</p>
		<div class="links">${contactLinks(data)}</div>
	</header>
	<section class="container"><p class="about">${esc(buildAboutSummary(data, locale))}</p></section>
	${skillsSection(data, strings)}
	${projectsSection(data, strings)}
	${experienceSection(data, strings)}
	${educationSection(data, strings)}
	${awardsSection(data, strings)}
	<footer class="footer">${esc(strings.footer)} &copy; ${new Date().getFullYear()} ${esc(personalInfo.fullName)}</footer>`;
};

export const buildPortfolioHtml = (data: ResumeData, locale: Locale = 'en'): string => {
	return `<!doctype html>
<html lang="${locale}">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>${esc(data.personalInfo.fullName)} — ${esc(artifactStrings(locale).portfolio)}</title>
	<style>${buildPortfolioCss()}</style>
</head>
<body>
${buildPortfolioBody(data, locale)}
</body>
</html>`;
};