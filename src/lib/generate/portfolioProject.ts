import JSZip from 'jszip';
import type { ResumeData } from '$lib/types/resume';
import type { Locale } from '$lib/i18n/messages';
import { saveBlob } from '$lib/export/download';
import { artifactStrings } from './i18n';
import { esc } from './encode';
import { buildPortfolioBody } from './portfolioSite';

const RESUME_TYPES = `export interface ResumeData {
	personalInfo: {
		fullName: string;
		email: string;
		phone: string;
		address: string;
		linkedin?: string;
		portfolio?: string;
		github?: string;
	};
	education: {
		id: string;
		institution: string;
		degree: string;
		field: string;
		location: string;
		startDate: string;
		endDate: string;
		current: boolean;
		gpa?: string;
		honors?: string;
		relevantCoursework?: string;
		bullets: { id: string; value: string }[];
	}[];
	experience: {
		id: string;
		company: string;
		position: string;
		location: string;
		startDate: string;
		endDate: string;
		current: boolean;
		bullets: { id: string; value: string }[];
	}[];
	projects: { id: string; name: string; description: string; link: string; tech: string }[];
	skills: { id: string; category: string; items: string }[];
	awards: { id: string; title: string; issuer: string; date: string; description?: string }[];
};
`;

export const downloadPortfolioZip = async (
	data: ResumeData,
	filename: string = 'portfolio.zip',
	locale: Locale = 'en',
): Promise<void> => {
	const zip = new JSZip();
	const folder = zip.folder('portfolio')!;

	const packageJson = {
		name: 'portfolio',
		private: true,
		version: '0.0.0',
		type: 'module',
		scripts: {
			dev: 'vite',
			build: 'tsc && vite build',
			preview: 'vite preview',
		},
		devDependencies: {
			typescript: '^5.9.0',
			vite: '^7.0.0',
			tailwindcss: '^4.3.0',
			'@tailwindcss/vite': '^4.3.0',
		},
	};

	const tsconfig = {
		compilerOptions: {
			target: 'ES2022',
			module: 'ESNext',
			moduleResolution: 'bundler',
			strict: true,
			noEmit: true,
			skipLibCheck: true,
			isolatedModules: true,
		},
		include: ['src'],
	};

	const viteConfig = `import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	base: './',
	plugins: [tailwindcss()],
});
`;

	const indexHtml = `<!doctype html>
<html lang="${locale}">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>${esc(data.personalInfo.fullName)} — ${esc(artifactStrings(locale).portfolio)}</title>
	<script type="module" src="/src/main.ts"></script>
</head>
<body>
${buildPortfolioBody(data, locale)}
</body>
</html>
`;

	const dataTs = `import type { ResumeData } from './types';

export const resumeData: ResumeData = ${JSON.stringify(data, null, 2)};
`;

	const mainTs = `import './index.css';
`;

	const viteEnvDts = `/// <reference types="vite/client" />

declare module '*.css';
`;

	const typesTs = RESUME_TYPES;

	const indexCss = `@import "tailwindcss";

html {
	scroll-behavior: smooth;
	-webkit-font-smoothing: antialiased;
}
`;

	const readmeMd = `# Portfolio

Personal portfolio site generated with [ProfileForge](https://github.com/).

## Run

\`\`\`sh
npm install
npm run dev
\`\`\`

## Build

\`\`\`sh
npm run build
\`\`\`

The built site is emitted to \`dist/\` and works from any sub-path or \`file://\`
thanks to \`base: './'\`.

## Customize

- Your data lives in \`src/data.ts\`, typed as \`ResumeData\` (see \`src/types.ts\`).
  Edit it and re-run \`npm run build\` to re-render.
- The markup is pre-rendered in \`index.html\`; edit it directly if you like.
- Styles use [Tailwind CSS](https://tailwindcss.com) utility classes compiled via
  the \`@tailwindcss/vite\` plugin; your \`@import "tailwindcss"\` lives in
  \`src/index.css\`.
- \`src/main.ts\` is the entry point for any custom JavaScript you want to add.
`;

	folder.file('package.json', JSON.stringify(packageJson, null, 2));
	folder.file('tsconfig.json', JSON.stringify(tsconfig, null, 2));
	folder.file('vite.config.ts', viteConfig);
	folder.file('index.html', indexHtml);
	folder.file('src/types.ts', typesTs);
	folder.file('src/data.ts', dataTs);
	folder.file('src/main.ts', mainTs);
	folder.file('src/vite-env.d.ts', viteEnvDts);
	folder.file('src/index.css', indexCss);
	folder.file('README.md', readmeMd);

	const blob = await zip.generateAsync({ type: 'blob' });
	saveBlob(blob, filename);
};