/** Perfil e chaves do aplicativo neste dispositivo. Nada disso sai da máquina. */

export const DEVICE_KEYS = {
  profile: "atlas-local-profile",
  visits: "atlas-local-visits",
  userData: "atlas-local-user-data",
  editorial: "atlas-editorial-overrides",
  appState: "atlas-state",
} as const;

export type LocalProfile = {
  id: string;
  name: string;
  createdAt: string;
};

type AuthEvent = "SIGNED_IN" | "SIGNED_OUT" | "USER_UPDATED";
type Listener = (event: AuthEvent) => void;

const listeners = new Set<Listener>();

function emit(event: AuthEvent) {
  for (const listener of listeners) listener(event);
}

export function readLocalProfile(): LocalProfile | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(DEVICE_KEYS.profile);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LocalProfile;
    if (!parsed?.id || !parsed?.name) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function signInLocal(name: string): LocalProfile {
  const profile: LocalProfile = {
    id: crypto.randomUUID(),
    name: name.trim(),
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(DEVICE_KEYS.profile, JSON.stringify(profile));
  emit("SIGNED_IN");
  return profile;
}

export function signOutLocal() {
  if (typeof localStorage !== "undefined") localStorage.removeItem(DEVICE_KEYS.profile);
  emit("SIGNED_OUT");
}

export function subscribeLocalProfile(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
