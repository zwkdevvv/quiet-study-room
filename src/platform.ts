import { RoomPersistedState, ProfileData, Lang } from './types';

const STORAGE_KEY = 'quiet_study_room_v1';
const memoryFallback = new Map<string, string>();

export function todayDateStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultProfile(
  id: string,
  nickname: string,
  gender: 'female' | 'male' = 'female',
  lang: Lang = 'ko'
): ProfileData {
  return {
    id,
    nickname,
    gender,
    coins: 10,
    adDate: todayDateStr(),
    adCountToday: 0,
    soundEnabled: true,
    lang,
    rentedBoothId: null,
    rentedUntil: null,
    preferredSeatId: 'O1',
    updatedAt: 0,
  };
}

export function isBoothRentalActive(profile: ProfileData, now = Date.now()): boolean {
  return Boolean(profile.rentedBoothId && profile.rentedUntil && profile.rentedUntil > now);
}

export function createDefaultState(): RoomPersistedState {
  const defaultId = 'profile_default';
  return {
    schemaVersion: 1,
    activeProfileId: defaultId,
    profiles: {
      [defaultId]: createDefaultProfile(defaultId, '공부하는 다람쥐', 'female', 'ko'),
    },
    boothNotes: {},
    lang: 'ko',
    soundEnabled: true,
  };
}

function safeLocalRead(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch {
    // Sandboxed iframe fallback
  }
  return memoryFallback.get(key) ?? null;
}

function safeLocalWrite(key: string, value: string): void {
  memoryFallback.set(key, value);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Sandboxed iframe fallback
  }
}

export function hydrateState(raw: unknown): RoomPersistedState {
  const def = createDefaultState();
  if (!raw || typeof raw !== 'object') return def;
  const obj = raw as Partial<RoomPersistedState>;

  const lang: Lang = obj.lang === 'en' ? 'en' : 'ko';
  const soundEnabled = typeof obj.soundEnabled === 'boolean' ? obj.soundEnabled : true;
  const profiles: Record<string, ProfileData> = {};

  if (obj.profiles && typeof obj.profiles === 'object') {
    for (const [id, p] of Object.entries(obj.profiles)) {
      if (!p || typeof p !== 'object') continue;
      const base = createDefaultProfile(id, typeof p.nickname === 'string' && p.nickname.trim() ? p.nickname : 'Guest');
      const rentedUntil =
        typeof p.rentedUntil === 'number' && Number.isFinite(p.rentedUntil) ? p.rentedUntil : null;
      const rentedBoothId = typeof p.rentedBoothId === 'string' ? p.rentedBoothId : null;
      const rentalValid = Boolean(rentedBoothId && rentedUntil && rentedUntil > Date.now());
      const rawPref = typeof p.preferredSeatId === 'string' ? p.preferredSeatId : 'O1';
      // Do not default preferredSeatId to an unrented private booth
      const safePref = rawPref.startsWith('B') && (!rentalValid || rawPref !== rentedBoothId) ? 'O1' : rawPref;

      profiles[id] = {
        ...base,
        ...p,
        id,
        gender: p.gender === 'male' ? 'male' : 'female',
        coins: Number.isFinite(p.coins) && p.coins >= 0 ? Math.floor(p.coins) : 10,
        adCountToday:
          p.adDate === todayDateStr() && Number.isFinite(p.adCountToday)
            ? Math.max(0, Math.min(5, Math.floor(p.adCountToday)))
            : 0,
        adDate: todayDateStr(),
        soundEnabled: typeof p.soundEnabled === 'boolean' ? p.soundEnabled : soundEnabled,
        lang: p.lang === 'en' ? 'en' : 'ko',
        rentedBoothId: rentalValid ? rentedBoothId : null,
        rentedUntil: rentalValid ? rentedUntil : null,
        preferredSeatId: safePref,
        updatedAt: typeof p.updatedAt === 'number' && Number.isFinite(p.updatedAt) ? p.updatedAt : 0,
      };
    }
  }

  if (Object.keys(profiles).length === 0) {
    profiles[def.activeProfileId] = def.profiles[def.activeProfileId];
  }

  const activeProfileId =
    typeof obj.activeProfileId === 'string' && profiles[obj.activeProfileId]
      ? obj.activeProfileId
      : Object.keys(profiles)[0];

  const boothNotes: RoomPersistedState['boothNotes'] = {};
  if (obj.boothNotes && typeof obj.boothNotes === 'object') {
    for (const [seatId, arr] of Object.entries(obj.boothNotes)) {
      if (!Array.isArray(arr)) continue;
      boothNotes[seatId] = arr
        .filter((n) => n && typeof n.text === 'string' && typeof n.author === 'string')
        .slice(0, 8);
    }
  }

  return {
    schemaVersion: 1,
    activeProfileId,
    profiles,
    boothNotes,
    lang,
    soundEnabled,
  };
}

export async function loadPersistedState(): Promise<RoomPersistedState> {
  try {
    const pf = window.pillowfort?.storage;
    if (pf) {
      const fromPf = await Promise.race([
        pf.get<RoomPersistedState>(STORAGE_KEY, undefined),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 500)),
      ]);
      if (fromPf) return hydrateState(fromPf);
    }
  } catch {
    // Fallback to localStorage
  }

  const rawStr = safeLocalRead(STORAGE_KEY);
  if (rawStr) {
    try {
      return hydrateState(JSON.parse(rawStr));
    } catch {
      return createDefaultState();
    }
  }
  return createDefaultState();
}

export function savePersistedState(state: RoomPersistedState): void {
  const json = JSON.stringify(state);
  safeLocalWrite(STORAGE_KEY, json);
  try {
    window.pillowfort?.storage?.set(STORAGE_KEY, state).catch(() => {});
  } catch {
    // Ignore async error
  }
}

export function registerAutoSave(getState: () => RoomPersistedState): () => void {
  try {
    const onAutoSave = window.pillowfort?.storage?.onAutoSave;
    if (onAutoSave) {
      return onAutoSave(() => ({ [STORAGE_KEY]: getState() }), { intervalMs: 10000 });
    }
  } catch {
    // Ignore
  }
  return () => {};
}
