import { Gender, Lang, ProfileData, AuthSnapshot, CloudSyncState } from './types';
import { todayDateStr } from './platform';

const SESSION_KEY = 'qsr_supabase_session_v1';
const PKCE_KEY = 'qsr_supabase_pkce_verifier_v1';

interface SupabaseConfig {
  url: string;
  anonKey: string;
}

interface StoredSession {
  access_token: string;
  refresh_token: string;
  expires_at: number; // epoch seconds
  user: {
    id: string;
    email?: string;
    app_metadata?: { provider?: string };
  };
}

export interface CloudProfileRow {
  user_id: string;
  nickname: string;
  gender: Gender;
  coins: number;
  ad_date: string;
  ad_count_today: number;
  sound_enabled: boolean;
  lang: Lang;
  rented_booth_id: string | null;
  rented_until: number | null;
  preferred_seat_id: string | null;
  updated_at: number;
}

const memoryMap = new Map<string, string>();

function readStorage(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch {
    // Sandboxed iframe
  }
  return memoryMap.get(key) ?? null;
}

function writeStorage(key: string, val: string | null): void {
  if (val === null) {
    memoryMap.delete(key);
  } else {
    memoryMap.set(key, val);
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      if (val === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, val);
    }
  } catch {
    // Sandboxed iframe
  }
}

function readSessionStorage(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return window.sessionStorage.getItem(key);
    }
  } catch {
    // Ignore
  }
  return readStorage(key);
}

function writeSessionStorage(key: string, val: string | null): void {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      if (val === null) window.sessionStorage.removeItem(key);
      else window.sessionStorage.setItem(key, val);
    }
  } catch {
    // Ignore
  }
  writeStorage(key, val);
}

function getMetaContent(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const el = document.querySelector(`meta[name="${name}"]`);
  const content = el?.getAttribute('content')?.trim();
  return content || undefined;
}

function getProcessEnv(name: string): string | undefined {
  try {
    const p = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
    return p?.env?.[name]?.trim() || undefined;
  } catch {
    return undefined;
  }
}

export function getSupabaseConfig(): SupabaseConfig | null {
  const win = typeof window !== 'undefined' ? window : undefined;
  const url =
    import.meta.env.VITE_SUPABASE_URL?.trim() ||
    win?.__SUPABASE_CONFIG__?.url?.trim() ||
    win?.__ENV__?.VITE_SUPABASE_URL?.trim() ||
    win?.__ENV__?.SUPABASE_URL?.trim() ||
    getMetaContent('supabase-url') ||
    getProcessEnv('VITE_SUPABASE_URL') ||
    getProcessEnv('SUPABASE_URL');

  const anonKey =
    import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ||
    win?.__SUPABASE_CONFIG__?.anonKey?.trim() ||
    win?.__ENV__?.VITE_SUPABASE_ANON_KEY?.trim() ||
    win?.__ENV__?.SUPABASE_ANON_KEY?.trim() ||
    getMetaContent('supabase-anon-key') ||
    getProcessEnv('VITE_SUPABASE_ANON_KEY') ||
    getProcessEnv('SUPABASE_ANON_KEY');

  if (!url || !anonKey) return null;
  if (url.includes('your-project') || anonKey.includes('your-anon-key')) return null;

  return {
    url: url.replace(/\/+$/, ''),
    anonKey,
  };
}

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function createPkcePair(): Promise<{ verifier: string; challenge: string } | null> {
  try {
    if (typeof window === 'undefined' || !window.crypto?.getRandomValues || !window.crypto?.subtle) {
      return null;
    }
    const raw = new Uint8Array(48);
    window.crypto.getRandomValues(raw);
    const verifier = base64UrlEncode(raw);
    const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    const challenge = base64UrlEncode(new Uint8Array(digest));
    return { verifier, challenge };
  } catch {
    return null;
  }
}

export function mergeProfileWithCloud(local: ProfileData, remote: CloudProfileRow, now = Date.now()): ProfileData {
  const remoteRentalValid = Boolean(remote.rented_booth_id && remote.rented_until && remote.rented_until > now);
  const localRentalValid = Boolean(local.rentedBoothId && local.rentedUntil && local.rentedUntil > now);
  const localUpdated = local.updatedAt ?? 0;
  const remoteUpdated = remote.updated_at ?? 0;

  // Treat fresh guest defaults as lower priority than an existing cloud profile
  const localLooksFreshDefault =
    localUpdated === 0 && !localRentalValid && local.coins === 10 && local.adCountToday === 0;

  if (localLooksFreshDefault || remoteUpdated >= localUpdated) {
    const rawPref = remote.preferred_seat_id || 'O1';
    const safePref =
      rawPref.startsWith('B') && (!remoteRentalValid || rawPref !== remote.rented_booth_id) ? 'O1' : rawPref;
    return {
      ...local,
      nickname: remote.nickname?.trim() || local.nickname,
      gender: remote.gender === 'male' ? 'male' : 'female',
      coins: Number.isFinite(remote.coins) && remote.coins >= 0 ? Math.floor(remote.coins) : local.coins,
      adDate: todayDateStr(),
      adCountToday:
        remote.ad_date === todayDateStr() && Number.isFinite(remote.ad_count_today)
          ? Math.max(0, Math.min(5, Math.floor(remote.ad_count_today)))
          : 0,
      soundEnabled: typeof remote.sound_enabled === 'boolean' ? remote.sound_enabled : local.soundEnabled,
      lang: remote.lang === 'en' ? 'en' : 'ko',
      rentedBoothId: remoteRentalValid ? remote.rented_booth_id : null,
      rentedUntil: remoteRentalValid ? remote.rented_until : null,
      preferredSeatId: safePref,
      updatedAt: remoteUpdated || now,
    };
  }

  return {
    ...local,
    rentedBoothId: localRentalValid ? local.rentedBoothId : null,
    rentedUntil: localRentalValid ? local.rentedUntil : null,
  };
}

export class SupabaseSyncClient {
  private config: SupabaseConfig | null;
  private session: StoredSession | null = null;
  private syncState: CloudSyncState = 'unconfigured';
  private lastSyncedAt: number | null = null;
  private errorMsg: string | null = null;
  private pushTimer: number | null = null;
  private listeners = new Set<() => void>();

  constructor() {
    this.config = getSupabaseConfig();
    this.syncState = this.config ? 'signed_out' : 'unconfigured';
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    for (const fn of this.listeners) fn();
  }

  public getSnapshot(): AuthSnapshot {
    return {
      configured: Boolean(this.config),
      state: this.syncState,
      userId: this.session?.user?.id ?? null,
      provider: this.session?.user?.app_metadata?.provider ?? null,
      displayEmail: this.session?.user?.email ?? null,
      lastSyncedAt: this.lastSyncedAt,
      errorMsg: this.errorMsg,
    };
  }

  public isSignedIn(): boolean {
    return Boolean(this.config && this.session?.access_token && this.session?.user?.id);
  }

  public async init(): Promise<void> {
    this.config = getSupabaseConfig();
    if (!this.config) {
      this.syncState = 'unconfigured';
      this.emit();
      return;
    }

    this.syncState = 'signed_out';

    try {
      // 1. Check PKCE ?code= callback in URL
      const urlObj = new URL(window.location.href);
      const authCode = urlObj.searchParams.get('code');
      const authErr = urlObj.searchParams.get('error_description') || urlObj.searchParams.get('error');

      if (authErr) {
        this.errorMsg = authErr;
        this.syncState = 'error';
        urlObj.searchParams.delete('error');
        urlObj.searchParams.delete('error_description');
        window.history.replaceState({}, document.title, urlObj.toString());
        this.emit();
        return;
      }

      if (authCode) {
        const verifier = readSessionStorage(PKCE_KEY);
        writeSessionStorage(PKCE_KEY, null);
        urlObj.searchParams.delete('code');
        urlObj.searchParams.delete('state');
        window.history.replaceState({}, document.title, urlObj.toString());

        if (verifier) {
          const ok = await this.exchangePkceCode(authCode, verifier);
          if (ok) {
            this.syncState = 'synced';
            this.emit();
            return;
          }
        }
      }

      // 2. Check implicit / magic link #access_token= hash callback
      if (window.location.hash && window.location.hash.includes('access_token=')) {
        const hashParams = new URLSearchParams(window.location.hash.slice(1));
        const accessToken = hashParams.get('access_token');
        const refreshToken = hashParams.get('refresh_token') || '';
        const expiresIn = Number(hashParams.get('expires_in') || '3600');
        window.history.replaceState({}, document.title, window.location.pathname + window.location.search);

        if (accessToken) {
          const user = await this.fetchUser(accessToken);
          if (user) {
            this.saveSession({
              access_token: accessToken,
              refresh_token: refreshToken,
              expires_at: Math.floor(Date.now() / 1000) + (Number.isFinite(expiresIn) ? expiresIn : 3600),
              user,
            });
            this.syncState = 'synced';
            this.emit();
            return;
          }
        }
      }

      // 3. Restore stored session
      const raw = readStorage(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredSession;
        if (parsed?.access_token && parsed?.user?.id) {
          this.session = parsed;
          const valid = await this.ensureValidSession();
          this.syncState = valid ? 'synced' : 'signed_out';
        }
      }
    } catch (err) {
      this.errorMsg = err instanceof Error ? err.message : 'Auth init failed';
      this.syncState = 'error';
    }
    this.emit();
  }

  private saveSession(session: StoredSession | null): void {
    this.session = session;
    writeStorage(SESSION_KEY, session ? JSON.stringify(session) : null);
  }

  private async fetchUser(accessToken: string): Promise<StoredSession['user'] | null> {
    if (!this.config) return null;
    const res = await fetch(`${this.config.url}/auth/v1/user`, {
      headers: {
        apikey: this.config.anonKey,
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as StoredSession['user'];
    return data?.id ? data : null;
  }

  private async exchangePkceCode(authCode: string, codeVerifier: string): Promise<boolean> {
    if (!this.config) return false;
    const res = await fetch(`${this.config.url}/auth/v1/token?grant_type=pkce`, {
      method: 'POST',
      headers: {
        apikey: this.config.anonKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ auth_code: authCode, code_verifier: codeVerifier }),
    });
    if (!res.ok) {
      this.errorMsg = `OAuth exchange failed (${res.status})`;
      return false;
    }
    const data = (await res.json()) as {
      access_token: string;
      refresh_token: string;
      expires_in?: number;
      user?: StoredSession['user'];
    };
    if (!data.access_token || !data.user?.id) return false;
    this.saveSession({
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Math.floor(Date.now() / 1000) + (data.expires_in ?? 3600),
      user: data.user,
    });
    return true;
  }

  private async ensureValidSession(): Promise<boolean> {
    if (!this.config || !this.session) return false;
    const nowSec = Math.floor(Date.now() / 1000);
    if (this.session.expires_at > nowSec + 60) {
      return true;
    }
    if (!this.session.refresh_token) {
      this.saveSession(null);
      return false;
    }
    try {
      const res = await fetch(`${this.config.url}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: {
          apikey: this.config.anonKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh_token: this.session.refresh_token }),
      });
      if (!res.ok) {
        this.saveSession(null);
        return false;
      }
      const data = (await res.json()) as {
        access_token: string;
        refresh_token: string;
        expires_in?: number;
        user?: StoredSession['user'];
      };
      if (!data.access_token) {
        this.saveSession(null);
        return false;
      }
      this.saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token || this.session.refresh_token,
        expires_at: nowSec + (data.expires_in ?? 3600),
        user: data.user ?? this.session.user,
      });
      return true;
    } catch {
      return false;
    }
  }

  public async signInWithGoogle(): Promise<{ ok: boolean; error?: string }> {
    if (!this.config) {
      return { ok: false, error: 'Supabase not configured' };
    }
    this.errorMsg = null;
    const redirectTo = window.location.origin + window.location.pathname;
    const pkce = await createPkcePair();
    const params = new URLSearchParams({
      provider: 'google',
      redirect_to: redirectTo,
    });
    if (pkce) {
      writeSessionStorage(PKCE_KEY, pkce.verifier);
      params.set('code_challenge', pkce.challenge);
      params.set('code_challenge_method', 's256');
    }
    window.location.assign(`${this.config.url}/auth/v1/authorize?${params.toString()}`);
    return { ok: true };
  }

  public async sendMagicLink(email: string): Promise<{ ok: boolean; error?: string }> {
    if (!this.config) {
      return { ok: false, error: 'Supabase not configured' };
    }
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { ok: false, error: 'Invalid email' };
    }
    try {
      const redirectTo = window.location.origin + window.location.pathname;
      const res = await fetch(`${this.config.url}/auth/v1/otp`, {
        method: 'POST',
        headers: {
          apikey: this.config.anonKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: cleanEmail,
          create_user: true,
          options: { emailRedirectTo: redirectTo },
        }),
      });
      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        return { ok: false, error: errBody || `HTTP ${res.status}` };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Network error' };
    }
  }

  public async signOut(): Promise<void> {
    if (this.pushTimer !== null) {
      window.clearTimeout(this.pushTimer);
      this.pushTimer = null;
    }
    const token = this.session?.access_token;
    const cfg = this.config;
    this.saveSession(null);
    this.lastSyncedAt = null;
    this.errorMsg = null;
    this.syncState = cfg ? 'signed_out' : 'unconfigured';
    this.emit();

    if (cfg && token) {
      fetch(`${cfg.url}/auth/v1/logout`, {
        method: 'POST',
        headers: {
          apikey: cfg.anonKey,
          Authorization: `Bearer ${token}`,
        },
      }).catch(() => {});
    }
  }

  public async pullProfile(): Promise<CloudProfileRow | null> {
    if (!this.config || !this.session) return null;
    const valid = await this.ensureValidSession();
    if (!valid || !this.session) {
      this.syncState = 'signed_out';
      this.emit();
      return null;
    }

    this.syncState = 'syncing';
    this.emit();

    try {
      const userId = encodeURIComponent(this.session.user.id);
      const res = await fetch(`${this.config.url}/rest/v1/study_profiles?user_id=eq.${userId}&select=*`, {
        headers: {
          apikey: this.config.anonKey,
          Authorization: `Bearer ${this.session.access_token}`,
        },
      });
      if (!res.ok) {
        this.errorMsg = `Sync pull failed (${res.status})`;
        this.syncState = 'error';
        this.emit();
        return null;
      }
      const rows = (await res.json()) as CloudProfileRow[];
      this.lastSyncedAt = Date.now();
      this.errorMsg = null;
      this.syncState = 'synced';
      this.emit();
      return rows[0] ?? null;
    } catch (err) {
      this.errorMsg = err instanceof Error ? err.message : 'Sync pull failed';
      this.syncState = 'error';
      this.emit();
      return null;
    }
  }

  public async pushProfile(profile: ProfileData): Promise<boolean> {
    if (!this.config || !this.session) return false;
    const valid = await this.ensureValidSession();
    if (!valid || !this.session) {
      this.syncState = 'signed_out';
      this.emit();
      return false;
    }

    this.syncState = 'syncing';
    this.emit();

    const payload: CloudProfileRow = {
      user_id: this.session.user.id,
      nickname: profile.nickname,
      gender: profile.gender,
      coins: profile.coins,
      ad_date: profile.adDate,
      ad_count_today: profile.adCountToday,
      sound_enabled: profile.soundEnabled,
      lang: profile.lang,
      rented_booth_id: profile.rentedBoothId,
      rented_until: profile.rentedUntil,
      preferred_seat_id: profile.preferredSeatId,
      updated_at: profile.updatedAt || Date.now(),
    };

    try {
      const res = await fetch(`${this.config.url}/rest/v1/study_profiles?on_conflict=user_id`, {
        method: 'POST',
        headers: {
          apikey: this.config.anonKey,
          Authorization: `Bearer ${this.session.access_token}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=minimal',
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        this.errorMsg = `Sync push failed (${res.status})`;
        this.syncState = 'error';
        this.emit();
        return false;
      }
      this.lastSyncedAt = Date.now();
      this.errorMsg = null;
      this.syncState = 'synced';
      this.emit();
      return true;
    } catch (err) {
      this.errorMsg = err instanceof Error ? err.message : 'Sync push failed';
      this.syncState = 'error';
      this.emit();
      return false;
    }
  }

  public schedulePush(profile: ProfileData, delayMs = 600): void {
    if (!this.isSignedIn()) return;
    if (this.pushTimer !== null) {
      window.clearTimeout(this.pushTimer);
    }
    this.pushTimer = window.setTimeout(() => {
      this.pushTimer = null;
      void this.pushProfile(profile);
    }, delayMs);
  }
}
