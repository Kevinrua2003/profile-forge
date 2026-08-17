import {
	AlignmentType,
	BorderStyle,
	convertInchesToTwip,
	Document,
	Packer,
	Paragraph,
	TextRun,
	type ParagraphChild,
} from 'docx';
import type { ResumeData } from '$lib/types/resume';
import { formatDateRange } from '$lib/utils/formatDate';
import { t } from '$lib/i18n/locale.svelte';
import { saveBlob } from './download';

export const exportToDocx = async (
	resumeData: ResumeData,
	filename: string = 'resume.docx',
): Promise<void> => {
	const { personalInfo, education, experience, activities, skills, awards } = resumeData;

	const sections: Paragraph[] = [];

	// Header - Name
	if (personalInfo.fullName) {
		sections.push(
			new Paragraph({
				children: [
					new TextRun({
						text: personalInfo.fullName.toUpperCase(),
						bold: true,
						size: 28,
						font: 'Times New Roman',
					}),
				],
				alignment: AlignmentType.CENTER,
				spacing: { after: 100 },
			}),
		);
	}

	// Contact Info
	const contactParts = [
		personalInfo.address,
		personalInfo.phone,
		personalInfo.email,
		personalInfo.linkedin,
		personalInfo.portfolio,
		personalInfo.github,
	].filter(Boolean);

	if (contactParts.length > 0) {
		sections.push(
			new Paragraph({
				children: [
					new TextRun({
						text: contactParts.join(' | '),
						size: 20,
						font: 'Times New Roman',
					}),
				],
				alignment: AlignmentType.CENTER,
				spacing: { after: 200 },
			}),
		);
	}

	// Education Section
	if (education.length > 0) {
		sections.push(createSectionHeader(t('sectionEducation').toUpperCase()));
		education.forEach((edu) => {
			sections.push(
				createEntryHeader(edu.institution, edu.location),
				createEntrySubheader(
					`${edu.degree}${edu.field ? `${t('fieldIn')}${edu.field}` : ''}`,
					formatDateRange(edu.startDate, edu.endDate, edu.current),
				),
			);
			if (edu.gpa) {
				sections.push(createTextParagraph(`${t('gpaLabel')}${edu.gpa}`));
			}
			if (edu.honors) {
				sections.push(createTextParagraph(edu.honors));
			}
			if (edu.relevantCoursework) {
				sections.push(createTextParagraph(`${t('courseworkLabel')}${edu.relevantCoursework}`));
			}
			edu.bullets
				.filter((bullet) => bullet?.value?.trim())
				.forEach((bullet) => {
					sections.push(createBulletPoint(bullet.value));
				});
		});
	}

	// Experience Section
	if (experience.length > 0) {
		sections.push(createSectionHeader(t('sectionExperience').toUpperCase()));
		experience.forEach((exp) => {
			sections.push(
				createEntryHeader(exp.company, exp.location),
				createEntrySubheader(
					exp.position,
					formatDateRange(exp.startDate, exp.endDate, exp.current),
				),
			);
			exp.bullets
				.filter((bullet) => bullet?.value?.trim())
				.forEach((bullet) => {
					sections.push(createBulletPoint(bullet.value));
				});
		});
	}

	// Activities Section
	if (activities.length > 0) {
		sections.push(createSectionHeader(t('sectionActivities').toUpperCase()));
		activities.forEach((act) => {
			sections.push(
				createEntryHeader(act.organization, act.location),
				createEntrySubheader(
					act.role,
					formatDateRange(act.startDate, act.endDate),
				),
			);
			act.bullets
				.filter((bullet) => bullet?.value?.trim())
				.forEach((bullet) => {
					sections.push(createBulletPoint(bullet.value));
				});
		});
	}

	// Skills Section
	if (skills.length > 0) {
		sections.push(createSectionHeader(t('sectionSkills').toUpperCase()));
		skills.forEach((skill) => {
			sections.push(
				new Paragraph({
					children: [
						new TextRun({
							text: `${skill.category}: `,
							bold: true,
							size: 21,
							font: 'Times New Roman',
						}),
						new TextRun({
							text: skill.items,
							size: 21,
							font: 'Times New Roman',
						}),
					],
					spacing: { after: 60 },
				}),
			);
		});
	}

	// Awards Section
	if (awards.length > 0) {
		sections.push(createSectionHeader(t('sectionAwards').toUpperCase()));
		awards.forEach((award) => {
			sections.push(createEntryHeader(award.title, award.date));
			if (award.issuer) {
				sections.push(
					new Paragraph({
						children: [
							new TextRun({
								text: award.issuer,
								italics: true,
								size: 21,
								font: 'Times New Roman',
							}),
						],
						spacing: { after: 60 },
					}),
				);
			}
			if (award.description) {
				sections.push(createTextParagraph(award.description));
			}
		});
	}

	const doc = new Document({
		sections: [
			{
				properties: {
					page: {
						margin: {
							top: convertInchesToTwip(0.75),
							right: convertInchesToTwip(0.75),
							bottom: convertInchesToTwip(0.75),
							left: convertInchesToTwip(0.75),
						},
					},
				},
				children: sections,
			},
		],
	});

	const blob = await Packer.toBlob(doc);
	saveBlob(blob, filename);
};

const createSectionHeader = (text: string): Paragraph => {
	return new Paragraph({
		children: [createTextRun(text, { bold: true, size: 22 })],
		border: {
			bottom: {
				color: '000000',
				size: 6,
				style: BorderStyle.SINGLE,
			},
		},
		spacing: { before: 200, after: 100 },
	});
};

const createEntryHeader = (left: string, right: string): Paragraph => {
	return new Paragraph({
		children: [
			createTextRun(left, { bold: true, size: 21 }),
			createTextRun('\t' + right, { size: 21 }),
		],
		tabStops: [
			{
				type: 'right',
				position: convertInchesToTwip(7),
			},
		],
		spacing: { after: 40 },
	});
};

const createEntrySubheader = (left: string, right: string): Paragraph => {
	return new Paragraph({
		children: [
			createTextRun(left, { italics: true, size: 21 }),
			createTextRun('\t' + right, { italics: true, size: 21 }),
		],
		tabStops: [
			{
				type: 'right',
				position: convertInchesToTwip(7),
			},
		],
		spacing: { after: 40 },
	});
};

const createBulletPoint = (text: string): Paragraph => {
	return new Paragraph({
		children: [createTextRun(text, { size: 21 })],
		bullet: {
			level: 0,
		},
		spacing: { after: 40 },
	});
};

const createTextParagraph = (text: string): Paragraph => {
	return new Paragraph({
		children: [createTextRun(text, { size: 21 })],
		spacing: { after: 60 },
	});
};

const createTextRun = (
	text: string,
	options: { bold?: boolean; italics?: boolean; size: number },
): ParagraphChild => {
	return new TextRun({
		text,
		bold: options.bold,
		italics: options.italics,
		size: options.size,
		font: 'Times New Roman',
	});
};
