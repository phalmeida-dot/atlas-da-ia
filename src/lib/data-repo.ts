import { useQuery } from "@tanstack/react-query";
import type { DataManifest } from "@/data/schema";

const REMOTE_DATA_BASE = "https://phalmeida-dot.github.io/atlas-da-ia/data";
const CACHE_PREFIX = "atlas_data_v1:";
const MANIFEST_CACHE_KEY = "atlas_manifest_v1";

function localDataUrl(file: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.endsWith("/") ? base : base + "/"}data/${file}`;
}

function readCachedJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeCachedJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded — ignore gracefully
  }
}

let remoteManifestPromise: Promise<DataManifest | null> | null = null;

async function fetchRemoteManifest(): Promise<DataManifest | null> {
  if (typeof window === "undefined" || !navigator.onLine) return null;
  if (!remoteManifestPromise) {
    remoteManifestPromise = fetch(`${REMOTE_DATA_BASE}/manifest.json`, {
      cache: "no-cache",
      signal: AbortSignal.timeout(5000),
    })
      .then((r) => (r.ok ? (r.json() as Promise<DataManifest>) : null))
      .catch(() => null);
  }
  return remoteManifestPromise;
}

export async function fetchDataManifest(): Promise<DataManifest | null> {
  const cached = readCachedJson<DataManifest>(MANIFEST_CACHE_KEY);
  try {
    const remote = await fetchRemoteManifest();
    if (remote?.updatedAt) {
      writeCachedJson(MANIFEST_CACHE_KEY, remote);
      return remote;
    }
  } catch {
    // fallback below
  }
  try {
    const res = await fetch(localDataUrl("manifest.json"));
    if (res.ok) {
      const local = (await res.json()) as DataManifest;
      writeCachedJson(MANIFEST_CACHE_KEY, local);
      return local;
    }
  } catch {
    // offline fallback
  }
  return cached;
}

export async function fetchDataset<T>(filename: string, fallback: T): Promise<T> {
  const cacheKey = `${CACHE_PREFIX}${filename}`;
  const hashKey = `${CACHE_PREFIX}hash:${filename}`;
  const cached = readCachedJson<T>(cacheKey);

  // Try remote sync if online and hash changed
  try {
    const remoteManifest = await fetchRemoteManifest();
    const expectedHash = remoteManifest?.files?.[filename]?.sha256;
    const savedHash = typeof window !== "undefined" ? localStorage.getItem(hashKey) : null;
    if (expectedHash && expectedHash !== savedHash) {
      const res = await fetch(`${REMOTE_DATA_BASE}/${filename}`, {
        signal: AbortSignal.timeout(6000),
      });
      if (res.ok) {
        const data = (await res.json()) as T;
        writeCachedJson(cacheKey, data);
        try {
          localStorage.setItem(hashKey, expectedHash);
        } catch {}
        return data;
      }
    }
  } catch {
    // fall through to cached / local
  }

  if (cached !== null) return cached;

  try {
    const res = await fetch(localDataUrl(filename));
    if (res.ok) {
      const data = (await res.json()) as T;
      writeCachedJson(cacheKey, data);
      return data;
    }
  } catch {
    // offline fallback
  }

  return fallback;
}

export function useDataManifest() {
  return useQuery<DataManifest | null>({
    queryKey: ["atlas_data_manifest"],
    queryFn: fetchDataManifest,
    staleTime: 1000 * 60 * 30,
  });
}

export function formatBrDate(isoDate?: string | null): string {
  if (!isoDate) return "20/12/2026";
  const m = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return isoDate;
  return `${m[3]}/${m[2]}/${m[1]}`;
}
