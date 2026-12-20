export const OPEN_ONBOARDING_EVENT = "atlas:open-onboarding";

/** Abre o diálogo de personalização (OnboardingDialog) a partir de qualquer botão do site. */
export function openOnboarding() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_ONBOARDING_EVENT));
}
