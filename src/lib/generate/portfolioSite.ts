import type { ResumeData } from '$lib/types/resume';
import { buildAboutSummary } from './about';

const escHtml = (s: string): string =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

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
				`<a class="chip" href="${escHtml(item.href)}" target="_blank" rel="noopener">${escHtml(item.label)}</a>`,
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
.skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.skill-chip { background: var(--paper); border: 1px solid var(--line); padding: 0.4rem 0.9rem; border-radius: 999px; font-size: 0.85rem; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr)); gap: 1.25rem; }
.card { background: var(--paper); border: 1px solid var(--line); border-radius: 0.75rem; padding: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem; box-shadow: 0 1px 2px rgba(26,35,50,0.05); }
.card h3 { font-size: 1.1rem; }
.card .meta { color: var(--ink-soft); font-size: 0.9rem; }
.card .tags { display: flex; flex-wrap: wrap; gap: 0.35rem; }
.tag { background: #e8eef6; color: var(--navy); padding: 0.15rem 0.6rem; border-radius: 999px; font-size: 0.75rem; }
.entry { margin-bottom: 1.5rem; }
.entry h3 { font-size: 1.1rem; }
.entry .meta { color: var(--ink-soft); font-size: 0.9rem; margin-top: 0.15rem; }
.entry ul { margin: 0.5rem 0 0 1.25rem; color: var(--ink-soft); }
.footer { text-align: center; padding: 2rem 1rem; color: var(--ink-soft); font-size: 0.9rem; }
`;

const experienceSection = (data: ResumeData): string => {
	const list = data.experience
		.map(
			(exp) => `
			<div class="entry">
				<h3>${escHtml(exp.position)} — ${escHtml(exp.company)}</h3>
				<div class="meta">${escHtml([exp.location, [exp.startDate, exp.current ? 'Present' : exp.endDate].filter(Boolean).join(' — ')].filter(Boolean).join(' · '))}</div>
				<ul>${exp.bullets.filter((b) => b.value.trim()).map((b) => `<li>${escHtml(b.value)}</li>`).join('')}</ul>
			</div>`,
		)
		.join('');
	return `<section class="container"><h2>Experience</h2>${list}</section>`;
};

const projectsSection = (data: ResumeData): string => {
	const cards = data.projects
		.map(
			(prj) => `
			<div class="card">
				<h3>${escHtml(prj.name)}${prj.link ? ` <a href="${escHtml(prj.link)}" target="_blank" rel="noopener">↗</a>` : ''}</h3>
				${prj.tech ? `<div class="tags">${prj.tech.split(',').map((t) => `<span class="tag">${escHtml(t.trim())}</span>`).join('')}</div>` : ''}
				${prj.description ? `<p class="meta">${escHtml(prj.description)}</p>` : ''}
			</div>`,
		)
		.join('');
	return `<section class="container"><h2>Projects</h2><div class="grid">${cards}</div></section>`;
};

const educationSection = (data: ResumeData): string => {
	const list = data.education
		.map(
			(edu) => `
			<div class="entry">
				<h3>${escHtml(edu.degree)} — ${escHtml(edu.institution)}</h3>
				<div class="meta">${escHtml([edu.location, [edu.startDate, edu.current ? 'Present' : edu.endDate].filter(Boolean).join(' — ')].filter(Boolean).join(' · '))}</div>
				${edu.gpa ? `<div class="meta">GPA: ${escHtml(edu.gpa)}</div>` : ''}
				${edu.honors ? `<div class="meta">${escHtml(edu.honors)}</div>` : ''}
			</div>`,
		)
		.join('');
	return `<section class="container"><h2>Education</h2>${list}</section>`;
};

const awardsSection = (data: ResumeData): string => {
	const list = data.awards
		.map(
			(award) => `
			<div class="entry">
				<h3>${escHtml(award.title)}${award.date ? ` <span class="meta">(${escHtml(award.date)})</span>` : ''}</h3>
				${award.issuer ? `<div class="meta">${escHtml(award.issuer)}</div>` : ''}
				${award.description ? `<p class="meta">${escHtml(award.description)}</p>` : ''}
			</div>`,
		)
		.join('');
	return `<section class="container"><h2>Awards</h2>${list}</section>`;
};

const skillsSection = (data: ResumeData): string => {
	const chips = data.skills
		.flatMap((s) => s.items.split(','))
		.map((s) => s.trim())
		.filter(Boolean)
		.map((s) => `<span class="skill-chip">${escHtml(s)}</span>`)
		.join('');
	return `<section class="container"><h2>Skills</h2><div class="skills">${chips}</div></section>`;
};

export const buildPortfolioBody = (data: ResumeData): string => {
	const { personalInfo } = data;
	const tagline = data.experience[0]?.position.trim() || 'Software Developer';
	return `
	<header class="hero">
		<h1>${escHtml(personalInfo.fullName)}</h1>
		<p class="tagline">${escHtml(tagline)}</p>
		<div class="links">${contactLinks(data)}</div>
	</header>
	<section class="container"><p class="about">${escHtml(buildAboutSummary(data))}</p></section>
	${skillsSection(data)}
	${projectsSection(data)}
	${experienceSection(data)}
	${educationSection(data)}
	${awardsSection(data)}
	<footer class="footer">Built with the CV Builder &copy; ${new Date().getFullYear()} ${escHtml(personalInfo.fullName)}</footer>`;
};

export const buildPortfolioHtml = (data: ResumeData): string => {
	return `<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>${escHtml(data.personalInfo.fullName)} — Portfolio</title>
	<style>${buildPortfolioCss()}</style>
</head>
<body>
${buildPortfolioBody(data)}
</body>
</html>`;
};