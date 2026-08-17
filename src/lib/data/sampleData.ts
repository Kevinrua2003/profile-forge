import type { ResumeData } from '$lib/types/resume';

export const sampleResumeData: ResumeData = {
	personalInfo: {
		fullName: 'John Doe',
		email: 'johndoe@example.com',
		phone: '0987654321',
		address: 'Quezon City, Philippines, 1116',
		linkedin: 'linkedin.com/in/johndoe',
		portfolio: 'johndoe.com',
		github: 'github.com/johndoe',
	},
	education: [
		{
			id: '1',
			institution: 'University of the Philippines',
			degree: 'Bachelor of Science in Computer Science',
			field: 'Software Engineering',
			location: 'Quezon City, Philippines',
			startDate: '2021-09',
			endDate: '2025-05',
			current: false,
			gpa: '3.85/4.0',
			honors: "Dean's List (all semesters)",
			relevantCoursework:
				'Econometrics, Data Structures, Machine Learning, Corporate Finance',
			bullets: [
				{
					id: '1',
					value:
						'Studies in Software Engineering, Web Developing, Discrete Mathematics, and etc.',
				},
			],
		},
	],
	experience: [
		{
			id: '1',
			company: 'JPMorgan Chase & Co.',
			position: 'Software Engineering',
			location: 'Manila, Philippines',
			startDate: '2024-06',
			endDate: '2024-08',
			current: false,
			bullets: [
				{
					id: '1',
					value:
						'Developed backend microservices in Java and Spring Boot to support internal transaction monitoring systems',
				},
				{
					id: '2',
					value:
						'Designed and implemented RESTful APIs consumed by multiple internal applications, handling thousands of daily requests',
				},
				{
					id: '3',
					value:
						'Optimized SQL queries and database indexing, improving response times by approximately 25%',
				},
				{
					id: '4',
					value:
						'Collaborated with cross-functional teams using Agile practices, participating in sprint planning, code reviews, and deployments',
				},
				{
					id: '5',
					value:
						'Wrote unit and integration tests using JUnit and Mockito to ensure system reliability and maintainability',
				},
			],
		},
		{
			id: '2',
			company: 'IBM',
			position: 'Software Research Assistant',
			location: 'Manila, Philippines',
			startDate: '2023-09',
			endDate: '2024-05',
			current: false,
			bullets: [
				{
					id: '1',
					value:
						'Collaborated with a team of researchers to develop a Python-based tool for analyzing software usage patterns',
				},
				{
					id: '2',
					value: 'Contributed to a research paper published in a prestigious journal',
				},
				{
					id: '3',
					value:
						'Presented research findings at a prestigious conference and received recognition for outstanding contributions',
				},
				{
					id: '4',
					value:
						'Collaborated with a team of researchers to develop a Python-based tool for analyzing software usage patterns',
				},
			],
		},
	],
	projects: [
		{
			id: '1',
			name: 'TaskFlow',
			description:
				'Full-stack task management app with real-time collaboration, drag-and-drop boards, and role-based permissions.',
			link: 'github.com/johndoe/taskflow',
			tech: 'React, Node.js, MongoDB',
		},
		{
			id: '2',
			name: 'FitTrack',
			description:
				'Fitness tracking web app that visualizes workout history and progress with interactive charts.',
			link: 'github.com/johndoe/fittrack',
			tech: 'Next.js, TypeScript, PostgreSQL',
		},
	],
	skills: [
		{
			id: '1',
			category: 'Technical',
			items: 'Python, R, SQL, Excel (VBA), React, Next.js, Node.js, MongoDB',
		},
		{
			id: '2',
			category: 'Languages',
			items: 'English (Native), Mandarin Chinese (Fluent), Spanish (Conversational)',
		},
	],
	awards: [
		{
			id: '1',
			title: "Dean's List Award",
			issuer: 'University of the Philippines',
			date: '2023',
			description: 'Awarded to top 5% of students for academic excellence',
		},
	],
};
