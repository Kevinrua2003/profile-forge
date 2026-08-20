interface SkillIcon {
	src: string;
	color: string;
}

const esc = (s: string): string =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const si = (slug: string, color: string): SkillIcon => ({
	src: `https://cdn.simpleicons.org/${slug}/${color.replace('#', '')}`,
	color,
});

const devicon = (slug: string, variant: string, color: string): SkillIcon => ({
	src: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-${variant}.svg`,
	color,
});

const TABLE: Record<string, SkillIcon> = {
	typescript: si('typescript', '#3178C6'),
	javascript: si('javascript', '#F7DF1E'),
	python: si('python', '#3776AB'),
	react: si('react', '#61DAFB'),
	nextjs: si('nextdotjs', '#4A4A4A'),
	nodejs: si('nodedotjs', '#5FA04E'),
	html: si('html5', '#E34F26'),
	html5: si('html5', '#E34F26'),
	css: si('css', '#1572B6'),
	css3: si('css', '#1572B6'),
	sass: si('sass', '#CC6699'),
	tailwind: si('tailwindcss', '#06B6D4'),
	'tailwindcss': si('tailwindcss', '#06B6D4'),
	svelte: si('svelte', '#FF3E00'),
	vue: si('vuedotjs', '#4FC08D'),
	angular: si('angular', '#DD0031'),
	java: si('openjdk', '#E76F00'),
	kotlin: si('kotlin', '#7F52FF'),
	go: si('go', '#00ADD8'),
	golang: si('go', '#00ADD8'),
	rust: si('rust', '#4A4A4A'),
	c: si('c', '#A8B9CC'),
	'c++': si('cplusplus', '#00599C'),
	'c#': devicon('csharp', 'original', '#512BD4'),
	dotnet: si('dotnet', '#512BD4'),
	php: si('php', '#777BB4'),
	ruby: si('ruby', '#CC342D'),
	swift: si('swift', '#F05138'),
	dart: si('dart', '#0175C2'),
	flutter: si('flutter', '#02569B'),
	bootstrap: si('bootstrap', '#7952B3'),
	mysql: si('mysql', '#4479A1'),
	postgres: si('postgresql', '#4169E1'),
	postgresql: si('postgresql', '#4169E1'),
	mongodb: si('mongodb', '#47A248'),
	sqlite: si('sqlite', '#003B57'),
	redis: si('redis', '#DC382D'),
	graphql: si('graphql', '#E10098'),
	docker: si('docker', '#2496ED'),
	kubernetes: si('kubernetes', '#326CE5'),
	terraform: si('terraform', '#7B42BC'),
	ansible: si('ansible', '#EE0000'),
	nginx: si('nginx', '#009639'),
	git: si('git', '#F05032'),
	github: si('github', '#4A4A4A'),
	gitlab: si('gitlab', '#FC6D26'),
	githubactions: si('githubactions', '#2088FF'),
	linux: si('linux', '#FCC624'),
	bash: si('gnubash', '#4EAA25'),
	shell: si('gnubash', '#4EAA25'),
	vim: si('vim', '#019733'),
	vscode: devicon('vscode', 'original', '#007ACC'),
	powershell: devicon('powershell', 'original', '#5391FE'),
	windows: devicon('windows11', 'original', '#0078D4'),
	jest: si('jest', '#C21325'),
	playwright: devicon('playwright', 'original', '#2EAD33'),
	azure: devicon('azure', 'original', '#0078D4'),
	gcp: si('googlecloud', '#4285F4'),
	firebase: si('firebase', '#FFCA28'),
	spring: si('spring', '#6DB33F'),
	django: si('django', '#092E20'),
	flask: si('flask', '#4A4A4A'),
	rails: si('rubyonrails', '#D30001'),
	laravel: si('laravel', '#FF2D20'),
	express: si('express', '#4A4A4A'),
	nestjs: si('nestjs', '#E0234E'),
	deno: si('deno', '#4A4A4A'),
	solidity: si('solidity', '#6B7280'),
	npm: si('npm', '#CB3837'),
	yarn: si('yarn', '#2C8EBB'),
	pnpm: si('pnpm', '#F69220'),
	vite: si('vite', '#646CFF'),
	webpack: si('webpack', '#8DD6F9'),
	wordpress: si('wordpress', '#21759B'),
	r: si('r', '#276DC3'),
	lua: si('lua', '#2C2D72'),
	numpy: si('numpy', '#013243'),
	pandas: si('pandas', '#150458'),
	tensorflow: si('tensorflow', '#FF6F00'),
	pytorch: si('pytorch', '#EE4C2C'),
	sklearn: si('scikitlearn', '#F7931E'),
	jupyter: si('jupyter', '#F37626'),
	kafka: si('apachekafka', '#4A4A4A'),
	rabbitmq: si('rabbitmq', '#FF6600'),
	elasticsearch: si('elasticsearch', '#005571'),
	matlab: devicon('matlab', 'original', '#E16737'),
};

const normalize = (raw: string): string =>
	raw
		.trim()
		.toLowerCase()
		.replace(/\([^)]*\)/g, '')
		.replace(/[\s._-]+/g, '')
		.trim();

export const getSkillEntry = (raw: string): SkillIcon | null => TABLE[normalize(raw)] ?? null;

export const skillBadge = (raw: string, size = 16): string => {
	const label = raw.trim();
	const entry = getSkillEntry(label);
	if (!entry) {
		return `<span style="background-color:#f6f8fa;border:1px solid #d0d7de;color:#57606a;border-radius:8px;padding:2px;font-size:13px;font-weight:600;margin:2px">${esc(label)}</span>`;
	}
	const { src, color } = entry;
	return `<span style="padding:2px 8px;margin:2px;" title="${esc(label)}"><img src="${src}" alt="${esc(label)}" width="${size}" height="${size}" style="display:inline-block;vertical-align:middle" /></span>`;
};