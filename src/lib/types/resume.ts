export interface PersonalInfo {
	fullName: string;
	email: string;
	phone: string;
	address: string;
	linkedin?: string;
	portfolio?: string;
	github?: string;
}

export interface Education {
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
	bullets: {
		id: string;
		value: string;
	}[];
}

export interface Experience {
	id: string;
	company: string;
	position: string;
	location: string;
	startDate: string;
	endDate: string;
	current: boolean;
	bullets: {
		id: string;
		value: string;
	}[];
}

export interface Activity {
	id: string;
	organization: string;
	role: string;
	location: string;
	startDate: string;
	endDate: string;
	bullets: {
		id: string;
		value: string;
	}[];
}

export interface Skill {
	id: string;
	category: string;
	items: string;
}

export interface Award {
	id: string;
	title: string;
	issuer: string;
	date: string;
	description?: string;
}

export interface ResumeData {
	personalInfo: PersonalInfo;
	education: Education[];
	experience: Experience[];
	activities: Activity[];
	skills: Skill[];
	awards: Award[];
}

export const emptyResumeData: ResumeData = {
	personalInfo: {
		fullName: '',
		email: '',
		phone: '',
		address: '',
		linkedin: '',
		portfolio: '',
		github: '',
	},
	education: [],
	experience: [],
	activities: [],
	skills: [],
	awards: [],
};
