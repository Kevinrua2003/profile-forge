import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

export const exportToPdf = async (
	elementId: string,
	filename: string = 'resume.pdf',
): Promise<void> => {
	const element = document.getElementById(elementId);
	if (!element) throw new Error('Resume element not found');

	const PAGE_WIDTH_IN = 8.5;
	const PAGE_HEIGHT_IN = 11;
	const MARGIN_IN = 0.5;
	const SCALE = 2;

	const clone = element.cloneNode(true) as HTMLElement;
	clone.style.width = `${PAGE_WIDTH_IN}in`;
	clone.style.position = 'absolute';
	clone.style.left = '-9999px';
	clone.style.top = '0';
	clone.style.backgroundColor = '#ffffff';
	document.body.appendChild(clone);

	try {
		const canvas = await html2canvas(clone, {
			scale: SCALE,
			useCORS: true,
			logging: false,
			backgroundColor: '#ffffff',
		});

		const pdf = new jsPDF({
			orientation: 'portrait',
			unit: 'in',
			format: [PAGE_WIDTH_IN, PAGE_HEIGHT_IN],
		});

		const pxPerIn = canvas.width / PAGE_WIDTH_IN;
		const totalHeightPx = canvas.height;

		// Page geometry: Letter portrait 8.5 x 11in, 0.5in margins on all sides.
		// Same top offset on every page so page breaks align with the visual .resume-page
		// (the original used a different offset on page 0, which desynced the slices).
		// ponytail: html2canvas can't reflow overflowing text, a long bullet may still
		// split across a slice boundary. Accepted limitation, not in scope.
		const topOffsetIn = MARGIN_IN;
		const availableHeightIn = PAGE_HEIGHT_IN - MARGIN_IN * 2;

		let currentYPx = 0;
		let pageIndex = 0;

		while (currentYPx < totalHeightPx) {
			if (pageIndex > 0) pdf.addPage();

			const sliceHeightPx = Math.min(
				availableHeightIn * pxPerIn,
				totalHeightPx - currentYPx,
			);

			const sliceCanvas = document.createElement('canvas');
			sliceCanvas.width = canvas.width;
			sliceCanvas.height = sliceHeightPx;
			const sliceCtx = sliceCanvas.getContext('2d');

			sliceCtx?.drawImage(
				canvas,
				0,
				currentYPx,
				canvas.width,
				sliceHeightPx,
				0,
				0,
				sliceCanvas.width,
				sliceCanvas.height,
			);

			const sliceData = sliceCanvas.toDataURL('image/png');
			const imgHeightIn = sliceHeightPx / pxPerIn;

			pdf.addImage(sliceData, 'PNG', 0, topOffsetIn, PAGE_WIDTH_IN, imgHeightIn);

			currentYPx += sliceHeightPx;
			pageIndex++;
		}

		pdf.save(filename);
	} finally {
		document.body.removeChild(clone);
	}
};
