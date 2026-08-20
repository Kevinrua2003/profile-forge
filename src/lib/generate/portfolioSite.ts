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
				`<a class="inline-flex items-center rounded-full border border-neutral-300 bg-neutral-50 px-4 py-1.5 text-sm text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-100 hover:text-neutral-900" href="${esc(item.href)}" target="_blank" rel="noopener">${esc(item.label)}</a>`,
		)
		.join('');
};

const dateRange = (start: string, end: string, current: boolean, present: string): string =>
	[start, current ? present : end].filter(Boolean).join(' — ');

const section = (num: string, title: string, inner: string): string => `
<section class="border-t border-neutral-200 py-14 md:py-16">
	<div class="mx-auto max-w-3xl px-6">
		<div class="flex items-baseline gap-3">
			<span class="font-mono text-xs tracking-widest text-neutral-400">${num}</span>
			<h2 class="text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl">${esc(title)}</h2>
		</div>
		<div class="mt-8">${inner}</div>
	</div>
</section>`;

const skillRow = (category: string, items: string[]): string => `
<div class="flex flex-wrap items-center gap-x-2 gap-y-3 py-2.5">
	<span class="w-36 shrink-0 font-mono text-sm text-neutral-400">${esc(category)}</span>
	<span class="flex flex-wrap items-center">${items.map((s) => skillBadge(s, 18, { inline: true })).join('')}</span>
</div>`;

const metaLine = (parts: string[]): string =>
	parts.filter(Boolean).length
		? `<span class="shrink-0 font-mono text-xs tracking-wide text-neutral-400">${esc(parts.filter(Boolean).join(' · '))}</span>`
		: '';

const experienceSection = (data: ResumeData, strings: ReturnType<typeof artifactStrings>): string => {
	const list = data.experience
		.map(
			(exp) => `
			<div class="border-t border-neutral-200 py-6 first:border-t-0 first:pt-0">
				<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
					<h3 class="text-lg font-semibold text-neutral-900">${esc(exp.position)} — ${esc(exp.company)}</h3>
					${metaLine([exp.location, dateRange(exp.startDate, exp.endDate, exp.current, strings.present)])}
				</div>
				<ul class="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-600">${exp.bullets.filter((b) => b.value.trim()).map((b) => `<li>${esc(b.value)}</li>`).join('')}</ul>
			</div>`,
		)
		.join('');
	return section('03', strings.experience, `<div>${list}</div>`);
};

const projectsSection = (data: ResumeData, strings: ReturnType<typeof artifactStrings>): string => {
	const cards = data.projects
		.map((prj) => {
			const tech = prj.tech ? `<div class="mt-2.5 flex flex-wrap items-center">${prj.tech.split(',').map((t) => skillBadge(t.trim(), 16, { inline: true })).join('')}</div>` : '';
			const desc = prj.description ? `<p class="mt-3 text-sm leading-relaxed text-neutral-500">${esc(prj.description)}</p>` : '';
			const inner = `
				<h3 class="flex flex-wrap items-center justify-between gap-2 text-lg font-semibold text-neutral-900">${esc(prj.name)}${prj.link ? '<span class="text-neutral-300 transition-colors group-hover:text-neutral-500">↗</span>' : ''}</h3>
				${tech}
				${desc}`;
			return prj.link
				? `<a class="group flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-colors hover:border-neutral-400 hover:bg-neutral-50" href="${esc(prj.link)}" target="_blank" rel="noopener">${inner}</a>`
				: `<div class="group flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">${inner}</div>`;
		})
		.join('');
	return section('02', strings.projects, `<div class="grid gap-4 sm:grid-cols-2">${cards}</div>`);
};

const educationSection = (data: ResumeData, strings: ReturnType<typeof artifactStrings>): string => {
	const list = data.education
		.map(
			(edu) => `
			<div class="border-t border-neutral-200 py-6 first:border-t-0 first:pt-0">
				<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
					<h3 class="text-lg font-semibold text-neutral-900">${esc(edu.degree)} — ${esc(edu.institution)}</h3>
					${metaLine([edu.location, dateRange(edu.startDate, edu.endDate, edu.current, strings.present)])}
				</div>
				${edu.gpa || edu.honors ? `<p class="mt-2 text-sm text-neutral-500">${[edu.gpa ? `${strings.gpa}${esc(edu.gpa)}` : '', edu.honors ? esc(edu.honors) : ''].filter(Boolean).join(' · ')}</p>` : ''}
			</div>`,
		)
		.join('');
	return section('04', strings.education, `<div>${list}</div>`);
};

const awardsSection = (data: ResumeData, strings: ReturnType<typeof artifactStrings>): string => {
	const list = data.awards
		.map(
			(award) => `
			<div class="border-t border-neutral-200 py-5 first:border-t-0 first:pt-0">
				<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
					<h3 class="font-semibold text-neutral-900">${esc(award.title)}</h3>
					${award.date ? `<span class="font-mono text-xs tracking-wide text-neutral-400">${esc(award.date)}</span>` : ''}
				</div>
				${award.issuer ? `<p class="mt-1 text-sm text-neutral-500">${esc(award.issuer)}</p>` : ''}
				${award.description ? `<p class="mt-1.5 text-sm leading-relaxed text-neutral-500">${esc(award.description)}</p>` : ''}
			</div>`,
		)
		.join('');
	return section('05', strings.awards, `<div>${list}</div>`);
};

const skillsSection = (data: ResumeData, strings: ReturnType<typeof artifactStrings>): string => {
	const rows = groupSkills(data.skills)
		.map((g) => skillRow(g.category, g.items))
		.join('');
	return section('01', strings.skills, `<div>${rows}</div>`);
};

export const buildPortfolioBody = (data: ResumeData, locale: Locale = 'en'): string => {
	const { personalInfo } = data;
	const strings = artifactStrings(locale);
	const tagline = data.experience[0]?.position.trim() || strings.defaultRole;
	return `
	<header class="bg-white">
		<div class="mx-auto max-w-3xl px-6 py-16 md:py-24">
			<p class="font-mono text-sm uppercase tracking-widest text-neutral-400">${esc(strings.portfolio)} / ${new Date().getFullYear()}</p>
			<h1 class="mt-4 text-4xl font-extrabold tracking-tight text-neutral-900 md:text-5xl">${esc(personalInfo.fullName)}</h1>
			<p class="mt-3 text-lg text-neutral-500">${esc(tagline)}</p>
			<nav class="mt-8 flex flex-wrap gap-2">${contactLinks(data)}</nav>
		</div>
	</header>
	<section class="bg-white">
		<div class="mx-auto max-w-3xl px-6 pb-8">
			<p class="text-base leading-relaxed text-neutral-600 md:text-lg">${esc(buildAboutSummary(data, locale))}</p>
		</div>
	</section>
	${skillsSection(data, strings)}
	${projectsSection(data, strings)}
	${experienceSection(data, strings)}
	${educationSection(data, strings)}
	${awardsSection(data, strings)}
	<footer class="border-t border-neutral-200 bg-white py-10">
		<p class="text-center font-mono text-xs tracking-wide text-neutral-400">${esc(strings.footer)} &copy; ${new Date().getFullYear()} ${esc(data.personalInfo.fullName)}</p>
	</footer>`;
};

export const buildPortfolioHtml = (data: ResumeData, locale: Locale = 'en'): string => {
	return `<!doctype html>
<html lang="${locale}">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>${esc(data.personalInfo.fullName)} — ${esc(artifactStrings(locale).portfolio)}</title>
	<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
</head>
<body class="bg-neutral-50 text-neutral-900 antialiased">
${buildPortfolioBody(data, locale)}
</body>
</html>`;
};