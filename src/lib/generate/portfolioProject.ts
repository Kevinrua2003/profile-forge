import JSZip from 'jszip';
import type { ResumeData } from '$lib/types/resume';
import { saveBlob } from '$lib/export/download';
import { buildPortfolioCss, buildPortfolioBody } from './portfolioSite';

export const downloadPortfolioZip = async (
	data: ResumeData,
	filename: string = 'portfolio.zip',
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

export default defineConfig({
	base: './',
});
`;

	const indexHtml = `<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>${esc(data.personalInfo.fullName)} — Portfolio</title>
	<link rel="stylesheet" href="/src/style.css" />
	<script type="module" src="/src/main.ts"></script>
</head>
<body>
${buildPortfolioBody(data)}
</body>
</html>
`;

	const mainTs = `import './style.css';
`;

	const styleCss = buildPortfolioCss();

	const readmeMd = `# Portfolio

Personal portfolio site generated with the [CV Builder](https://github.com/).

## Run

\`\`\`sh
npm install
npm run dev
\`\`\`

## Customize

The markup lives in \`index.html\`, the styling in \`src/style.css\`, and the
entry point in \`src/main.ts\`. Edit any of them and the dev server hot-reloads.
`;

	folder.file('package.json', JSON.stringify(packageJson, null, 2));
	folder.file('tsconfig.json', JSON.stringify(tsconfig, null, 2));
	folder.file('vite.config.ts', viteConfig);
	folder.file('index.html', indexHtml);
	folder.file('src/main.ts', mainTs);
	folder.file('src/style.css', styleCss);
	folder.file('README.md', readmeMd);

	const blob = await zip.generateAsync({ type: 'blob' });
	saveBlob(blob, filename);
};

const esc = (s: string): string =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');