import {
	siAngular,
	siAnsible,
	siApachekafka,
	siBootstrap,
	siC,
	siCplusplus,
	siCss,
	siDart,
	siDeno,
	siDjango,
	siDocker,
	siDotnet,
	siElasticsearch,
	siExpress,
	siFirebase,
	siFlask,
	siFlutter,
	siGit,
	siGithub,
	siGithubactions,
	siGitlab,
	siGnubash,
	siGo,
	siGooglecloud,
	siGraphql,
	siHtml5,
	siJest,
	siJupyter,
	siKotlin,
	siKubernetes,
	siLaravel,
	siLinux,
	siLua,
	siMongodb,
	siMysql,
	siNestjs,
	siNextdotjs,
	siNginx,
	siNodedotjs,
	siNpm,
	siNumpy,
	siOpenjdk,
	siPandas,
	siPhp,
	siPnpm,
	siPostgresql,
	siPytorch,
	siRabbitmq,
	siReact,
	siRedis,
	siR,
	siRubyonrails,
	siRuby,
	siRust,
	siSass,
	siScikitlearn,
	siSolidity,
	siSpring,
	siSqlite,
	siSvelte,
	siSwift,
	siTailwindcss,
	siTensorflow,
	siTerraform,
	siTypescript,
	siVim,
	siVite,
	siVuedotjs,
	siWebpack,
	siWordpress,
	siYarn,
	siJavascript,
	siPython,
} from 'simple-icons';
import type { Skill } from '$lib/types/resume';
import { esc } from './encode';

interface SimpleIcon {
	slug: string;
	hex: string;
	path: string;
}

interface SkillIcon {
	src: string;
	inline: string | null;
}

const remotes: Record<string, string> = {
	csharp: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg`,
	vscode: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg`,
	powershell: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/powershell/powershell-original.svg`,
	windows: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg`,
	azure: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg`,
	playwright: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg`,
	matlab: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matlab/matlab-original.svg`,
};

const cdn = (icon: SimpleIcon, color: string): string =>
	`https://cdn.simpleicons.org/${icon.slug}/${color.replace('#', '')}`;

const dataUri = (icon: SimpleIcon, color: string): string =>
	`data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}"><path d="${icon.path}"/></svg>`,
	)}`;

const si = (icon: SimpleIcon, color = `#${icon.hex}`): SkillIcon => ({
	src: cdn(icon, color),
	inline: dataUri(icon, color),
});

const devicon = (key: keyof typeof remotes, color: string): SkillIcon => ({
	src: remotes[key],
	inline: null,
});

const TABLE: Record<string, SkillIcon> = {
	typescript: si(siTypescript),
	javascript: si(siJavascript),
	python: si(siPython, '#3776AB'),
	react: si(siReact, '#61DAFB'),
	nextjs: si(siNextdotjs, '#4A4A4A'),
	nodejs: si(siNodedotjs, '#5FA04E'),
	html: si(siHtml5, '#E34F26'),
	html5: si(siHtml5, '#E34F26'),
	css: si(siCss, '#1572B6'),
	css3: si(siCss, '#1572B6'),
	sass: si(siSass, '#CC6699'),
	tailwind: si(siTailwindcss, '#06B6D4'),
	tailwindcss: si(siTailwindcss, '#06B6D4'),
	svelte: si(siSvelte, '#FF3E00'),
	vue: si(siVuedotjs, '#4FC08D'),
	angular: si(siAngular, '#DD0031'),
	java: si(siOpenjdk, '#E76F00'),
	kotlin: si(siKotlin, '#7F52FF'),
	go: si(siGo, '#00ADD8'),
	golang: si(siGo, '#00ADD8'),
	rust: si(siRust, '#4A4A4A'),
	c: si(siC, '#A8B9CC'),
	'c++': si(siCplusplus, '#00599C'),
	'c#': devicon('csharp', '#512BD4'),
	dotnet: si(siDotnet, '#512BD4'),
	php: si(siPhp, '#777BB4'),
	ruby: si(siRuby, '#CC342D'),
	swift: si(siSwift, '#F05138'),
	dart: si(siDart, '#0175C2'),
	flutter: si(siFlutter, '#02569B'),
	bootstrap: si(siBootstrap, '#7952B3'),
	mysql: si(siMysql, '#4479A1'),
	postgres: si(siPostgresql, '#4169E1'),
	postgresql: si(siPostgresql, '#4169E1'),
	mongodb: si(siMongodb, '#47A248'),
	sqlite: si(siSqlite, '#003B57'),
	redis: si(siRedis, '#DC382D'),
	graphql: si(siGraphql, '#E10098'),
	docker: si(siDocker, '#2496ED'),
	kubernetes: si(siKubernetes, '#326CE5'),
	terraform: si(siTerraform, '#7B42BC'),
	ansible: si(siAnsible, '#EE0000'),
	nginx: si(siNginx, '#009639'),
	git: si(siGit, '#F05032'),
	github: si(siGithub, '#4A4A4A'),
	gitlab: si(siGitlab, '#FC6D26'),
	githubactions: si(siGithubactions, '#2088FF'),
	linux: si(siLinux, '#FCC624'),
	bash: si(siGnubash, '#4EAA25'),
	shell: si(siGnubash, '#4EAA25'),
	vim: si(siVim, '#019733'),
	vscode: devicon('vscode', '#007ACC'),
	powershell: devicon('powershell', '#5391FE'),
	windows: devicon('windows', '#0078D4'),
	jest: si(siJest, '#C21325'),
	playwright: devicon('playwright', '#2EAD33'),
	azure: devicon('azure', '#0078D4'),
	gcp: si(siGooglecloud, '#4285F4'),
	firebase: si(siFirebase, '#FFCA28'),
	spring: si(siSpring, '#6DB33F'),
	django: si(siDjango, '#092E20'),
	flask: si(siFlask, '#4A4A4A'),
	rails: si(siRubyonrails, '#D30001'),
	laravel: si(siLaravel, '#FF2D20'),
	express: si(siExpress, '#4A4A4A'),
	nestjs: si(siNestjs, '#E0234E'),
	deno: si(siDeno, '#4A4A4A'),
	solidity: si(siSolidity, '#6B7280'),
	npm: si(siNpm, '#CB3837'),
	yarn: si(siYarn, '#2C8EBB'),
	pnpm: si(siPnpm, '#F69220'),
	vite: si(siVite, '#646CFF'),
	webpack: si(siWebpack, '#8DD6F9'),
	wordpress: si(siWordpress, '#21759B'),
	r: si(siR, '#276DC3'),
	lua: si(siLua, '#2C2D72'),
	numpy: si(siNumpy, '#013243'),
	pandas: si(siPandas, '#150458'),
	tensorflow: si(siTensorflow, '#FF6F00'),
	pytorch: si(siPytorch, '#EE4C2C'),
	sklearn: si(siScikitlearn, '#F7931E'),
	jupyter: si(siJupyter, '#F37626'),
	kafka: si(siApachekafka, '#4A4A4A'),
	rabbitmq: si(siRabbitmq, '#FF6600'),
	elasticsearch: si(siElasticsearch, '#005571'),
	matlab: devicon('matlab', '#E16737'),
};

const normalize = (raw: string): string =>
	raw
		.trim()
		.toLowerCase()
		.replace(/\([^)]*\)/g, '')
		.replace(/[\s._-]+/g, '')
		.trim();

export const getSkillEntry = (raw: string): SkillIcon | null => TABLE[normalize(raw)] ?? null;

export const skillBadge = (raw: string, size = 16, opts?: { inline?: boolean }): string => {
	const label = raw.trim();
	const entry = getSkillEntry(label);
	if (!entry) {
		return `<span style="background-color:#f6f8fa;border:1px solid #d0d7de;color:#57606a;border-radius:8px;padding:2px;font-size:13px;font-weight:600;margin:2px">${esc(label)}</span>`;
	}
	const src = opts?.inline ? (entry.inline ?? entry.src) : entry.src;
	return `<span style="padding:3px 8px;margin:2px;background-color:#f5f5f5;border-radius:9999px" title="${esc(label)}"><img src="${src}" alt="${esc(label)}" width="${size}" height="${size}" style="display:inline-block;vertical-align:middle" /></span>`;
};

export const groupSkills = (skills: Skill[]): { category: string; items: string[] }[] =>
	skills
		.map((s) => ({
			category: s.category.trim() || 'Skills',
			items: s.items
				.split(',')
				.map((i) => i.trim())
				.filter(Boolean),
		}))
		.filter((s) => s.items.length > 0);