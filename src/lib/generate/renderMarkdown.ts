// ponytail: miniature markdown renderer, not a full engine. Covers exactly
// the subset emitted by buildReadmeMarkdown (headings, hr, nested lists,
// bold/italic, links). Upgrade to marked+sanitizer if the generator grows
// tables/code blocks and the preview must match them.

const escHtml = (s: string): string =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const inline = (s: string): string => {
	let out = escHtml(s);
	out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, text: string, href: string) => {
		return `<a href="${href}" rel="noopener">${text}</a>`;
	});
	out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
	out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
	return out;
};

const renderList = (items: { level: number; text: string }[]): string => {
	let out = '';
	let depth = 0;
	for (const item of items) {
		while (depth < item.level) {
			out += '<ul>';
			depth++;
		}
		while (depth > item.level) {
			out += '</ul>';
			depth--;
		}
		out += `<li>${inline(item.text)}</li>`;
	}
	while (depth > 0) {
		out += '</ul>';
		depth--;
	}
	return out;
};

export const renderMarkdown = (markdown: string): string => {
	const lines = markdown.replace(/\r\n/g, '\n').split('\n');
	const html: string[] = [];
	let i = 0;
	let paragraph: string[] = [];

	const flushParagraph = () => {
		if (paragraph.length > 0) {
			html.push(`<p>${paragraph.map(inline).join('<br />')}</p>`);
			paragraph = [];
		}
	};

	while (i < lines.length) {
		const line = lines[i];
		const trimmed = line.trim();

		if (trimmed === '') {
			flushParagraph();
			i++;
			continue;
		}

		const heading = /^(#{1,6})\s+(.*)$/.exec(trimmed);
		if (heading) {
			flushParagraph();
			const level = heading[1].length;
			html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
			i++;
			continue;
		}

		if (/^-{3,}$/.test(trimmed)) {
			flushParagraph();
			html.push('<hr />');
			i++;
			continue;
		}

		const listMatch = /^(\s*)-\s+(.*)$/.exec(line);
		if (listMatch) {
			flushParagraph();
			const items: { level: number; text: string }[] = [];
			while (i < lines.length) {
				const m = /^(\s*)-\s+(.*)$/.exec(lines[i]);
				if (!m) break;
				items.push({ level: Math.floor(m[1].length / 2), text: m[2] });
				i++;
			}
			html.push(renderList(items));
			continue;
		}

		paragraph.push(trimmed);
		i++;
	}

	flushParagraph();
	return html.join('\n');
};