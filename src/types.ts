export type Lang = 'ko' | 'en';
export type Gender = 'female' | 'male';
export type AvatarPose = 'standing' | 'walking' | 'seated' | 'nap' | 'away';

export type SeatKind = 'booth' | 'open';

export interface StickyNote {
  id: string;
  author: string;
  text: string;
  color: '#fff19c' | '#c8f0d4' | '#ffd1c7' | '#cde8ff';
  createdAt: number;
}

export interface SeatDef {
  id: string; // 'B1'..'B10', 'O1'..'O6'
  kind: SeatKind;
  labelKo: string;
  labelEn: string;
  deskGridX: number;
  deskGridY: number;
  seatGridX: number;
  seatGridY: number;
  facing: 'sw' | 'se';
}

export interface BoothRental {
  seatId: string;
  ownerId: string;
  ownerName: string;
  expiresAt: number; // timestamp ms
  durationHours: 1 | 3 | 12 | 24;
}

export interface ProfileData {
  id: string;
  nickname: string;
  gender: Gender;
  coins: number;
  adDate: string; // YYYY-MM-DD
  adCountToday: number;
  soundEnabled: boolean;
  lang: Lang;
  rentedBoothId: string | null;
  rentedUntil: number | null;
  preferredSeatId: string | null;
  updatedAt?: number;
}

export type CloudSyncState = 'unconfigured' | 'signed_out' | 'syncing' | 'synced' | 'error';

export interface AuthSnapshot {
  configured: boolean;
  state: CloudSyncState;
  userId: string | null;
  provider: string | null;
  displayEmail: string | null;
  lastSyncedAt: number | null;
  errorMsg: string | null;
}

export interface RoomPersistedState {
  schemaVersion: number;
  activeProfileId: string;
  profiles: Record<string, ProfileData>;
  boothNotes: Record<string, StickyNote[]>; // keyed by seatId
  lang: Lang;
  soundEnabled: boolean;
}

export interface DemoCharacterConfig {
  id: string;
  nameKo: string;
  nameEn: string;
  gender: Gender;
  homeSeatId: string;
  initialPose: AvatarPose;
  initialNotes: Array<{
    authorKo: string;
    authorEn: string;
    textKo: string;
    textEn: string;
    color: StickyNote['color'];
  }>;
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    score: number;
    lives: number;
    player: {
      nickname: string;
      gender: Gender;
      pose: AvatarPose;
      gridX: number;
      gridY: number;
      seatId: string | null;
      rentedBoothId: string | null;
      rentedUntil: number | null;
      coins: number;
      lang: Lang;
    };
    timerSeconds: number;
    timerRunning: boolean;
    activeModal: string | null;
    cloudSync?: AuthSnapshot;
    demoCharacters: Array<{
      id: string;
      name: string;
      pose: AvatarPose;
      seatId: string;
    }>;
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    __SUPABASE_CONFIG__?: {
      url?: string;
      anonKey?: string;
    };
    __ENV__?: Record<string, string | undefined>;
    pillowfort?: {
      storage?: {
        get<T = unknown>(key: string, defaultValue?: T): Promise<T | null>;
        set<T>(key: string, value: T): Promise<T>;
        delete(key: string): Promise<void>;
        onAutoSave?(
          cb: (reason: string) => Record<string, unknown> | void,
          opts?: { intervalMs?: number; key?: string }
        ): () => void;
      };
      gamepad?: unknown;
    };
  }
}
