<script lang="ts">
	import { resumeState } from '$lib/state/resume.svelte';
	import { t } from '$lib/i18n/locale.svelte';
</script>

<form class="flex flex-col gap-4">
	<div>
		<label class="form-label" for="fullName">{t('personalFullName')}</label>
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
			<label class="form-label" for="email">{t('personalEmail')}</label>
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
			<label class="form-label" for="phone">{t('personalPhone')}</label>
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
		<label class="form-label" for="address">{t('personalAddress')}</label>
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
		<label class="form-label" for="linkedin">{t('personalLinkedin')}</label>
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
		<label class="form-label" for="portfolio">{t('personalPortfolio')}</label>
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
		<label class="form-label" for="github">{t('personalGithub')}</label>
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