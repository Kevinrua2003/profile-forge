<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
</script>

<form class="flex flex-col gap-4">
	<div>
		<label class="form-label" for="fullName">Full Name</label>
		<input
			id="fullName"
			type="text"
			class="form-input"
			placeholder="John Doe"
			value={resumeState.resumeData.personalInfo.fullName}
			oninput={(e) => resumeState.updatePersonalInfo({ fullName: e.currentTarget.value })}
		/>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
		<div>
			<label class="form-label" for="email">Email</label>
			<input
				id="email"
				type="email"
				class="form-input"
				placeholder="email@example.com"
				value={resumeState.resumeData.personalInfo.email}
				oninput={(e) => resumeState.updatePersonalInfo({ email: e.currentTarget.value })}
			/>
		</div>

		<div>
			<label class="form-label" for="phone">Phone</label>
			<input
				id="phone"
				type="tel"
				class="form-input"
				placeholder="09171234567"
				value={resumeState.resumeData.personalInfo.phone}
				oninput={(e) => resumeState.updatePersonalInfo({ phone: e.currentTarget.value })}
			/>
		</div>
	</div>

	<div>
		<label class="form-label" for="address">Location</label>
		<input
			id="address"
			type="text"
			class="form-input"
			placeholder="Quezon City, Philippines"
			value={resumeState.resumeData.personalInfo.address}
			oninput={(e) => resumeState.updatePersonalInfo({ address: e.currentTarget.value })}
		/>
	</div>

	<div>
		<label class="form-label" for="linkedin">LinkedIn (optional)</label>
		<input
			id="linkedin"
			type="text"
			class="form-input"
			placeholder="linkedin.com/in/yourprofile"
			value={resumeState.resumeData.personalInfo.linkedin || ''}
			oninput={(e) => resumeState.updatePersonalInfo({ linkedin: e.currentTarget.value })}
		/>
	</div>

	<div>
		<label class="form-label" for="portfolio">Portfolio (optional)</label>
		<input
			id="portfolio"
			type="text"
			class="form-input"
			placeholder="johndoe.dev"
			value={resumeState.resumeData.personalInfo.portfolio || ''}
			oninput={(e) => resumeState.updatePersonalInfo({ portfolio: e.currentTarget.value })}
		/>
	</div>

	<div>
		<label class="form-label" for="github">GitHub (optional)</label>
		<input
			id="github"
			type="text"
			class="form-input"
			placeholder="github.com/yourusername"
			value={resumeState.resumeData.personalInfo.github || ''}
			oninput={(e) => resumeState.updatePersonalInfo({ github: e.currentTarget.value })}
		/>
	</div>
</form>