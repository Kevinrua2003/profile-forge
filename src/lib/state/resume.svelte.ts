import {
	emptyResumeData,
	type Activity,
	type Award,
	type Education,
	type Experience,
	type PersonalInfo,
	type ResumeData,
	type Skill,
} from '$lib/types/resume';

const STORAGE_KEY = 'cv-builder-data';

const ARRAY_KEYS = ['education', 'experience', 'activities', 'skills', 'awards'] as const;
type ArrayKey = (typeof ARRAY_KEYS)[number];
type ItemOf<K extends ArrayKey> = ResumeData[K][number];

const createEmptyResume = (): ResumeData => structuredClone(emptyResumeData);

const isResumeData = (value: unknown): value is ResumeData => {
	if (typeof value !== 'object' || value === null) return false;
	const v = value as Record<string, unknown>;
	return (
		typeof v.personalInfo === 'object' &&
		v.personalInfo !== null &&
		Array.isArray(v.education) &&
		Array.isArray(v.experience) &&
		Array.isArray(v.activities) &&
		Array.isArray(v.skills) &&
		Array.isArray(v.awards)
	);
};

export class ResumeState {
	resumeData = $state<ResumeData>(createEmptyResume());
	isModalOpen = $state(false);
	modalMessage = $state('');
	modalOnConfirm = $state<(() => void) | null>(null);

	constructor() {
		if (typeof localStorage === 'undefined') return;

		const saved = localStorage.getItem(STORAGE_KEY);
		if (!saved) return;

		try {
			const parsed: unknown = JSON.parse(saved);
			if (isResumeData(parsed)) this.resumeData = parsed;
		} catch {
			// Corrupt saved data: keep the empty state.
		}
	}

	// Modal

	openConfirm(message: string, onConfirm: () => void): void {
		this.modalMessage = message;
		this.modalOnConfirm = onConfirm;
		this.isModalOpen = true;
	}

	closeModal(): void {
		this.isModalOpen = false;
		this.modalOnConfirm = null;
	}

	// Personal info

	updatePersonalInfo(patch: Partial<PersonalInfo>): void {
		this.resumeData.personalInfo = { ...this.resumeData.personalInfo, ...patch };
	}

	// Arrays (internal generic helpers)

	private addItem<K extends ArrayKey>(key: K, item: ItemOf<K>): void {
		const list = this.resumeData[key] as unknown as ItemOf<K>[];
		list.push(item);
	}

	private updateItem<K extends ArrayKey>(key: K, id: string, patch: Partial<ItemOf<K>>): void {
		const list = this.resumeData[key] as unknown as ItemOf<K>[];
		const index = list.findIndex((item) => item.id === id);
		if (index >= 0) list[index] = { ...list[index], ...patch };
	}

	private removeItem<K extends ArrayKey>(key: K, id: string): void {
		const list = this.resumeData[key] as unknown as ItemOf<K>[];
		const index = list.findIndex((item) => item.id === id);
		if (index >= 0) list.splice(index, 1);
	}

	// Education

	addEducation(item: Education): void {
		this.addItem('education', item);
	}

	updateEducation(id: string, patch: Partial<Education>): void {
		this.updateItem('education', id, patch);
	}

	removeEducation(id: string): void {
		this.removeItem('education', id);
	}

	// Experience

	addExperience(item: Experience): void {
		this.addItem('experience', item);
	}

	updateExperience(id: string, patch: Partial<Experience>): void {
		this.updateItem('experience', id, patch);
	}

	removeExperience(id: string): void {
		this.removeItem('experience', id);
	}

	// Activities

	addActivity(item: Activity): void {
		this.addItem('activities', item);
	}

	updateActivity(id: string, patch: Partial<Activity>): void {
		this.updateItem('activities', id, patch);
	}

	removeActivity(id: string): void {
		this.removeItem('activities', id);
	}

	// Skills

	addSkill(item: Skill): void {
		this.addItem('skills', item);
	}

	updateSkill(id: string, patch: Partial<Skill>): void {
		this.updateItem('skills', id, patch);
	}

	removeSkill(id: string): void {
		this.removeItem('skills', id);
	}

	// Awards

	addAward(item: Award): void {
		this.addItem('awards', item);
	}

	updateAward(id: string, patch: Partial<Award>): void {
		this.updateItem('awards', id, patch);
	}

	removeAward(id: string): void {
		this.removeItem('awards', id);
	}

	// Reorder: moves the item with `id` one position (direction -1 or 1), clamped to bounds.
	// No orderId: array position IS the order.

	moveItem<K extends keyof ResumeData>(key: K, id: string, direction: -1 | 1): void {
		const list = this.resumeData[key] as unknown as { id: string }[];
		const index = list.findIndex((item) => item.id === id);
		if (index < 0) return;

		const newIndex = index + direction;
		if (newIndex < 0 || newIndex >= list.length) return;

		const [item] = list.splice(index, 1);
		list.splice(newIndex, 0, item);
	}

	resetResume(): void {
		if (typeof localStorage !== 'undefined') localStorage.removeItem(STORAGE_KEY);
		this.resumeData = createEmptyResume();
	}

	async loadSampleData(): Promise<void> {
		const { sampleResumeData } = await import('$lib/data/sampleData');
		this.resumeData = sampleResumeData;
	}
}

export const resumeState = new ResumeState();
