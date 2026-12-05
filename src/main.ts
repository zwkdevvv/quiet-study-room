import Phaser from 'phaser';
import { SoundManager } from './audio';
import { t } from './i18n';
import {
  createDefaultProfile,
  isBoothRentalActive,
  loadPersistedState,
  registerAutoSave,
  savePersistedState,
  todayDateStr,
} from './platform';
import { DEMO_CHARACTERS, RENTAL_TIERS, SEATS, getSeatById } from './roomData';
import { StudyRoomScene } from './scenes/StudyRoomScene';
import { mergeProfileWithCloud, SupabaseSyncClient } from './supabase';
import { Gender, ProfileData, RoomPersistedState, SeatDef, StickyNote } from './types';
import { UIManager } from './uiManager';

const DEFAULT_FOCUS_SECONDS = 30 * 60;

async function bootstrap(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed cleanly
  }

  const persisted: RoomPersistedState = await loadPersistedState();
  const cloudSync = new SupabaseSyncClient();
  await cloudSync.init();

  const getActiveProfile = (): ProfileData => {
    const p = persisted.profiles[persisted.activeProfileId];
    if (p) return p;
    const firstKey = Object.keys(persisted.profiles)[0];
    return persisted.profiles[firstKey];
  };

  if (cloudSync.isSignedIn()) {
    const remote = await cloudSync.pullProfile();
    const prof = getActiveProfile();
    if (remote) {
      const merged = mergeProfileWithCloud(prof, remote);
      persisted.profiles[prof.id] = merged;
      persisted.lang = merged.lang;
      persisted.soundEnabled = merged.soundEnabled;
      savePersistedState(persisted);
    } else {
      prof.updatedAt = prof.updatedAt || Date.now();
      void cloudSync.pushProfile(prof);
    }
  }

  const sound = new SoundManager();
  sound.setEnabled(persisted.soundEnabled);

  let screenState: 'title' | 'playing' | 'gameover' = 'title';
  let timerSeconds = DEFAULT_FOCUS_SECONDS;
  let timerRunning = false;
  let timerAccum = 0;
  let paused = false;

  const persistAndSync = (immediate = false): void => {
    const prof = getActiveProfile();
    prof.updatedAt = Date.now();
    savePersistedState(persisted);
    if (immediate) {
      void cloudSync.pushProfile(prof);
    } else {
      cloudSync.schedulePush(prof);
    }
  };

  // Seed initial demo sticky notes if none exist yet for demo booths
  const seedDemoNotes = () => {
    for (const demo of DEMO_CHARACTERS) {
      if (!persisted.boothNotes[demo.homeSeatId] || persisted.boothNotes[demo.homeSeatId].length === 0) {
        persisted.boothNotes[demo.homeSeatId] = demo.initialNotes.map((n, idx) => ({
          id: `seed_${demo.id}_${idx}`,
          author: persisted.lang === 'ko' ? n.authorKo : n.authorEn,
          text: persisted.lang === 'ko' ? n.textKo : n.textEn,
          color: n.color,
          createdAt: Date.now() - (idx + 1) * 60000,
        }));
      }
    }
  };
  seedDemoNotes();

  const scene = new StudyRoomScene();

  const checkBoothExpiry = (notify = true): void => {
    const profile = getActiveProfile();
    if (profile.rentedBoothId && profile.rentedUntil && Date.now() >= profile.rentedUntil) {
      const expiredId = profile.rentedBoothId;
      profile.rentedBoothId = null;
      profile.rentedUntil = null;
      if (profile.preferredSeatId === expiredId) {
        profile.preferredSeatId = 'O1';
      }
      const pState = scene.getPlayerState();
      if (pState.seatId === expiredId) {
        if (timerRunning) timerRunning = false;
        scene.setPlayerPose('standing', null);
      }
      persistAndSync(true);
      scene.refreshSeatVisuals();
      ui.syncAll();
      if (notify && screenState === 'playing') {
        ui.showToast(t(persisted.lang).rentalExpired);
      }
    }
  };

  const ui = new UIManager(
    {
      onStartGame: (nickname, gender) => {
        sound.unlock();
        sound.play('ui_tap', 0.5);
        const prof = getActiveProfile();
        prof.nickname = nickname;
        prof.gender = gender;
        persisted.soundEnabled = sound.isEnabled();
        persistAndSync(false);

        screenState = 'playing';
        scene.syncPlayerProfile(prof.nickname, prof.gender);
        ui.showGameplayHUD();
        ui.syncAll();
        checkBoothExpiry(true);
      },

      onToggleLanguage: () => {
        sound.unlock();
        sound.play('ui_tap', 0.4);
        persisted.lang = persisted.lang === 'ko' ? 'en' : 'ko';
        const prof = getActiveProfile();
        prof.lang = persisted.lang;
        // Refresh seeded demo notes if untouched
        for (const demo of DEMO_CHARACTERS) {
          const curNotes = persisted.boothNotes[demo.homeSeatId] ?? [];
          persisted.boothNotes[demo.homeSeatId] = curNotes.map((note) => {
            if (!note.id.startsWith(`seed_${demo.id}_`)) return note;
            const idx = Number(note.id.split('_').pop());
            const src = demo.initialNotes[idx];
            if (!src) return note;
            return {
              ...note,
              author: persisted.lang === 'ko' ? src.authorKo : src.authorEn,
              text: persisted.lang === 'ko' ? src.textKo : src.textEn,
            };
          });
        }
        persistAndSync(false);
        scene.syncLanguage();
        ui.syncAll();
        if (screenState === 'playing') {
          ui.showToast(t(persisted.lang).toastLangSwitched);
        }
      },

      onToggleSound: () => {
        sound.unlock();
        const next = !sound.isEnabled();
        sound.setEnabled(next);
        persisted.soundEnabled = next;
        getActiveProfile().soundEnabled = next;
        persistAndSync(false);
        if (next) sound.play('ui_tap', 0.45);
        ui.syncAll();
      },

      onChangeGender: (gender: Gender) => {
        sound.unlock();
        sound.play('ui_tap', 0.45);
        const prof = getActiveProfile();
        prof.gender = gender;
        persistAndSync(false);
        scene.syncPlayerProfile(prof.nickname, prof.gender);
        ui.syncAll();
      },

      onSwitchOrCreateProfile: (nickname: string, gender: Gender, profileId?: string) => {
        sound.unlock();
        sound.play('ui_tap', 0.5);
        if (profileId && persisted.profiles[profileId]) {
          persisted.activeProfileId = profileId;
        } else {
          const newId = `profile_${Date.now()}`;
          persisted.profiles[newId] = createDefaultProfile(newId, nickname, gender, persisted.lang);
          persisted.activeProfileId = newId;
        }
        persistAndSync(true);
        const active = getActiveProfile();
        scene.syncPlayerProfile(active.nickname, active.gender);
        scene.refreshSeatVisuals();
        ui.syncAll();
      },

      onActionStudy: () => {
        sound.unlock();
        sound.play('ui_tap', 0.45);
        checkBoothExpiry(true);
        const prof = getActiveProfile();
        const pState = scene.getPlayerState();
        if (pState.pose === 'nap' && pState.seatId) {
          scene.setPlayerPose('seated', pState.seatId);
          ui.showToast(t(persisted.lang).toastSeated);
          ui.syncAll();
          return;
        }

        const canSitIn = (seat: SeatDef | undefined): seat is SeatDef => {
          if (!seat) return false;
          const occ = scene.getSeatOccupant(seat.id);
          if (occ && occ.id !== 'player') return false;
          if (seat.kind === 'booth') {
            return isBoothRentalActive(prof) && prof.rentedBoothId === seat.id;
          }
          return true;
        };

        const candidates: Array<SeatDef | undefined> = [
          getSeatById(pState.seatId),
          isBoothRentalActive(prof) ? getSeatById(prof.rentedBoothId) : undefined,
          getSeatById(prof.preferredSeatId),
          SEATS.find((s) => s.kind === 'open' && canSitIn(s)),
        ];
        const targetSeat = candidates.find(canSitIn) ?? getSeatById('O1')!;

        if (pState.pose === 'away') {
          scene.setPlayerPose('standing', null);
          ui.showToast(t(persisted.lang).toastWalkBack);
        }
        scene.walkPlayerToSeat(targetSeat);
        ui.syncAll();
      },

      onActionNap: () => {
        sound.unlock();
        const pState = scene.getPlayerState();
        if (!pState.seatId || pState.pose === 'away' || pState.pose === 'walking' || pState.pose === 'standing') {
          ui.showToast(t(persisted.lang).toastCannotWhileAway);
          return;
        }
        sound.play('ui_tap', 0.4);
        timerRunning = false;
        scene.setPlayerPose('nap', pState.seatId);
        ui.showToast(t(persisted.lang).toastNapStart);
        ui.syncAll();
      },

      onActionPenClick: () => {
        sound.unlock();
        const pState = scene.getPlayerState();
        if (!pState.seatId || pState.pose === 'away' || pState.pose === 'walking' || pState.pose === 'standing') {
          ui.showToast(t(persisted.lang).toastCannotWhileAway);
          return;
        }
        if (pState.pose === 'nap') {
          ui.showToast(t(persisted.lang).toastCannotWhileNap);
          return;
        }
        sound.play('pen_click', 0.7);
        ui.showToast(t(persisted.lang).toastPenClick);
      },

      onActionPageTurn: () => {
        sound.unlock();
        const pState = scene.getPlayerState();
        if (!pState.seatId || pState.pose === 'away' || pState.pose === 'walking' || pState.pose === 'standing') {
          ui.showToast(t(persisted.lang).toastCannotWhileAway);
          return;
        }
        if (pState.pose === 'nap') {
          ui.showToast(t(persisted.lang).toastCannotWhileNap);
          return;
        }
        sound.play('page_turn', 0.75);
        ui.showToast(t(persisted.lang).toastPageTurn);
      },

      onActionBathroom: () => {
        sound.unlock();
        sound.play('ui_tap', 0.45);
        const pState = scene.getPlayerState();
        const prof = getActiveProfile();
        const activeBooth = isBoothRentalActive(prof) ? prof.rentedBoothId : null;
        const pref = getSeatById(prof.preferredSeatId);
        const safePrefId =
          pref && (pref.kind === 'open' || pref.id === activeBooth) ? pref.id : null;
        const seatId =
          pState.seatId ||
          activeBooth ||
          safePrefId ||
          SEATS.find((s) => s.kind === 'open' && !scene.getSeatOccupant(s.id))?.id ||
          'O1';
        prof.preferredSeatId = seatId;
        if (timerRunning) {
          timerRunning = false;
        }
        scene.setPlayerPose('away', seatId);
        ui.showToast(t(persisted.lang).toastBathroom);
        ui.syncAll();
      },

      onTimerToggle: () => {
        sound.unlock();
        sound.play('ui_tap', 0.45);
        const pState = scene.getPlayerState();
        if (!timerRunning && (pState.pose !== 'seated' || !pState.seatId)) {
          ui.showToast(t(persisted.lang).toastCannotWhileAway);
          return;
        }
        timerRunning = !timerRunning;
        ui.showToast(timerRunning ? t(persisted.lang).toastTimerStarted : t(persisted.lang).toastTimerPaused);
        ui.syncAll();
      },

      onTimerReset: () => {
        sound.unlock();
        sound.play('ui_tap', 0.45);
        timerRunning = false;
        timerSeconds = DEFAULT_FOCUS_SECONDS;
        timerAccum = 0;
        ui.syncAll();
      },

      onZoomIn: () => {
        sound.unlock();
        scene.zoomBy(0.18);
      },

      onZoomOut: () => {
        sound.unlock();
        scene.zoomBy(-0.18);
      },

      onCamReset: () => {
        sound.unlock();
        scene.resetCamera();
      },

      onFullscreen: () => {
        sound.unlock();
        try {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.().catch(() => {});
          } else {
            document.exitFullscreen?.().catch(() => {});
          }
        } catch {
          // Ignore if blocked
        }
      },

      onRentBooth: (seatId, hours) => {
        sound.unlock();
        checkBoothExpiry(false);
        const strings = t(persisted.lang);
        const prof = getActiveProfile();
        if (isBoothRentalActive(prof) && prof.rentedBoothId !== seatId) {
          ui.showToast(strings.alreadyOwnBooth);
          return false;
        }
        const occ = scene.getSeatOccupant(seatId);
        if (occ && occ.id !== 'player') {
          ui.showToast(strings.boothOccupied);
          return false;
        }
        const tier = RENTAL_TIERS.find((r) => r.hours === hours);
        if (!tier) return false;
        if (prof.coins < tier.price) {
          ui.showToast(strings.notEnoughCoins);
          return false;
        }

        prof.coins -= tier.price;
        const baseUntil =
          isBoothRentalActive(prof) && prof.rentedBoothId === seatId && prof.rentedUntil
            ? prof.rentedUntil
            : Date.now();
        prof.rentedBoothId = seatId;
        prof.rentedUntil = baseUntil + hours * 3600 * 1000;
        prof.preferredSeatId = seatId;
        scene.evictDemoFromSeat(seatId);
        persistAndSync(true);

        sound.play('wood_chime', 0.7);
        const seat = getSeatById(seatId);
        if (seat) {
          scene.walkPlayerToSeat(seat);
          scene.focusOnSeat(seatId);
        }
        scene.refreshSeatVisuals();
        ui.showToast(strings.rentSuccess);
        ui.syncAll();
        return true;
      },

      onRemoveNote: (seatId, noteId) => {
        sound.unlock();
        const strings = t(persisted.lang);
        const prof = getActiveProfile();
        if (!(prof.rentedBoothId === seatId && isBoothRentalActive(prof))) {
          ui.showToast(strings.noteRemoveDenied);
          return false;
        }
        const existing = persisted.boothNotes[seatId] ?? [];
        const remaining = existing.filter((note) => note.id !== noteId);
        if (remaining.length === existing.length) return false;
        persisted.boothNotes[seatId] = remaining;
        savePersistedState(persisted);
        sound.play('page_turn', 0.55);
        scene.refreshSeatVisuals();
        ui.showToast(strings.noteRemoved);
        return true;
      },

      onAddNote: (seatId, text, color) => {
        sound.unlock();
        const strings = t(persisted.lang);
        const clean = text.trim().slice(0, 40);
        if (!clean) {
          ui.showToast(strings.noteNeedText);
          return false;
        }
        const existing = persisted.boothNotes[seatId] ?? [];
        if (existing.length >= 8) {
          ui.showToast(strings.noteLimitReached);
          return false;
        }
        const prof = getActiveProfile();
        const note: StickyNote = {
          id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          author: prof.nickname,
          text: clean,
          color,
          createdAt: Date.now(),
        };
        persisted.boothNotes[seatId] = [...existing, note];
        savePersistedState(persisted);
        sound.play('page_turn', 0.55);
        scene.refreshSeatVisuals();
        ui.showToast(strings.noteAdded);
        return true;
      },

      onCompleteAd: () => {
        sound.unlock();
        const strings = t(persisted.lang);
        const prof = getActiveProfile();
        const today = todayDateStr();
        if (prof.adDate !== today) {
          prof.adDate = today;
          prof.adCountToday = 0;
        }
        if (prof.adCountToday >= 5) {
          ui.showToast(strings.adQuotaEmpty);
          return;
        }
        prof.adCountToday += 1;
        prof.coins += 10;
        persistAndSync(true);

        sound.play('wood_chime', 0.7);
        sound.play('coin_roll', 0.65);
        ui.playCoinRollAnimation(10);
        ui.showToast(strings.adRewardSuccess);
        ui.syncAll();
      },

      onFocusSeat: (seatId) => {
        scene.focusOnSeat(seatId);
      },

      onGoogleSignIn: () => cloudSync.signInWithGoogle(),

      onSendMagicLink: (email: string) => cloudSync.sendMagicLink(email),

      onSyncNow: async () => {
        const prof = getActiveProfile();
        const remote = await cloudSync.pullProfile();
        if (remote) {
          const merged = mergeProfileWithCloud(prof, remote);
          persisted.profiles[prof.id] = merged;
          persisted.lang = merged.lang;
          persisted.soundEnabled = merged.soundEnabled;
          sound.setEnabled(merged.soundEnabled);
          savePersistedState(persisted);
          if ((prof.updatedAt ?? 0) > (remote.updated_at ?? 0)) {
            await cloudSync.pushProfile(merged);
          }
          scene.syncPlayerProfile(merged.nickname, merged.gender);
          scene.syncLanguage();
          scene.refreshSeatVisuals();
          ui.initTitleFromProfile(merged);
        } else if (cloudSync.isSignedIn()) {
          await cloudSync.pushProfile(prof);
        }
        ui.syncAll();
        if (cloudSync.getSnapshot().state === 'synced') {
          ui.showToast(t(persisted.lang).syncDoneToast);
        }
      },

      onSignOut: async () => {
        await cloudSync.signOut();
        ui.syncAll();
        ui.showToast(t(persisted.lang).syncSignedOutToast);
      },
    },
    () => {
      const prof = getActiveProfile();
      const pState = scene.getPlayerState();
      return {
        profile: prof,
        allProfiles: Object.values(persisted.profiles),
        lang: persisted.lang,
        soundEnabled: sound.isEnabled(),
        pose: pState.pose,
        seatId: pState.seatId,
        timerSeconds,
        timerRunning,
        notesBySeat: persisted.boothNotes,
        auth: cloudSync.getSnapshot(),
        seatOccupantName: (seatId: string) => {
          const occ = scene.getSeatOccupant(seatId);
          if (!occ) return null;
          const strings = t(persisted.lang);
          const status =
            occ.pose === 'nap'
              ? strings.napping
              : occ.pose === 'away'
                ? strings.away
                : strings.studying;
          return {
            name: `${occ.name} (${status})`,
            status,
            isDemo: occ.id !== 'player',
            isPlayer: occ.id === 'player',
          };
        },
      };
    }
  );

  cloudSync.subscribe(() => {
    ui.syncAll();
  });

  scene.setCallbacks({
    getLang: () => persisted.lang,
    getPlayerInfo: () => {
      const p = getActiveProfile();
      return {
        nickname: p.nickname,
        gender: p.gender,
        rentedBoothId: p.rentedBoothId,
        rentedUntil: p.rentedUntil,
        preferredSeatId: p.preferredSeatId,
      };
    },
    getNotesBySeat: () => persisted.boothNotes,
    canInteractWorld: () => screenState === 'playing' && ui.getActiveModal() === null,
    onSeatTapped: (seat: SeatDef) => {
      sound.unlock();
      sound.play('ui_tap', 0.4);
      const prof = getActiveProfile();
      if (seat.kind === 'open' || (isBoothRentalActive(prof) && prof.rentedBoothId === seat.id)) {
        prof.preferredSeatId = seat.id;
        persistAndSync(false);
      }
    },
    onFloorWalkStarted: () => {
      sound.unlock();
      if (timerRunning) {
        timerRunning = false;
        ui.showToast(t(persisted.lang).toastTimerPaused);
      }
      ui.syncAll();
    },
    onPlayerArrivedAtSeat: (seat: SeatDef) => {
      const prof = getActiveProfile();
      if (seat.kind === 'open' || (isBoothRentalActive(prof) && prof.rentedBoothId === seat.id)) {
        prof.preferredSeatId = seat.id;
        persistAndSync(false);
      }
      ui.showToast(t(persisted.lang).toastSeated);
      ui.syncAll();
    },
    onFootstep: () => {
      sound.play('footstep', 0.35);
    },
    onSeatOccupiedTap: (seat: SeatDef) => {
      sound.unlock();
      sound.play('ui_tap', 0.45);
      ui.showToast(t(persisted.lang).toastSeatTaken);
      ui.openBoothInspector(seat.id);
    },
    onNoteClusterTap: (seat: SeatDef) => {
      sound.unlock();
      sound.play('ui_tap', 0.45);
      ui.openBoothInspector(seat.id);
    },
    onPrivateBoothBlocked: (seat: SeatDef, reason: 'occupied' | 'unrented' | 'already_rented_other') => {
      sound.unlock();
      sound.play('ui_tap', 0.4);
      const strings = t(persisted.lang);
      if (reason === 'occupied') {
        ui.showToast(strings.toastPrivateBoothOccupied);
      } else if (reason === 'already_rented_other') {
        ui.showToast(strings.toastPrivateBoothAlreadyOther);
      } else {
        ui.showToast(strings.toastPrivateBoothNeedRent);
        ui.openRentModal(seat.id);
      }
    },
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'phaser-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1b2230',
    pixelArt: true,
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: [scene],
  });

  // Initialize UI title fields from saved profile
  ui.initTitleFromProfile(getActiveProfile());
  ui.syncAll();

  // Simulation / Timer tick (deterministic support for both rAF and window.game.sim)
  const tickSimulation = (dtSec: number) => {
    if (paused) return;
    checkBoothExpiry(true);

    if (timerRunning && screenState === 'playing') {
      const pState = scene.getPlayerState();
      if (pState.pose !== 'seated') {
        timerRunning = false;
        ui.syncAll();
      } else {
        timerAccum += dtSec;
        while (timerAccum >= 1) {
          timerAccum -= 1;
          if (timerSeconds > 0) {
            timerSeconds -= 1;
          }
          if (timerSeconds === 0) {
            timerRunning = false;
            sound.play('wood_chime', 0.75);
            ui.showToast(t(persisted.lang).toastTimerDone);
            break;
          }
        }
        ui.syncAll();
      }
    }
  };

  let lastMs = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(0.25, (now - lastMs) / 1000);
    lastMs = now;
    tickSimulation(dt);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // Auto-save on tab close
  registerAutoSave(() => persisted);

  // Expose window.game debug & playtest handle
  window.game = {
    get state() {
      const prof = getActiveProfile();
      const pState = scene.getPlayerState();
      return {
        screen: screenState,
        score: prof.coins,
        lives: 1,
        player: {
          nickname: prof.nickname,
          gender: prof.gender,
          pose: pState.pose,
          gridX: pState.gridX,
          gridY: pState.gridY,
          seatId: pState.seatId,
          rentedBoothId: isBoothRentalActive(prof) ? prof.rentedBoothId : null,
          rentedUntil: isBoothRentalActive(prof) ? prof.rentedUntil : null,
          coins: prof.coins,
          lang: persisted.lang,
        },
        timerSeconds,
        timerRunning,
        activeModal: ui.getActiveModal(),
        cloudSync: cloudSync.getSnapshot(),
        demoCharacters: scene.getDemoSummary(),
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.stepSimulation(dt);
        tickSimulation(dt);
      }
    },
    pause() {
      paused = true;
    },
    resume() {
      paused = false;
    },
  };

  // Prevent unused warning on game reference
  void game;
}

bootstrap();
