import { t } from './i18n';
import { isBoothRentalActive } from './platform';
import { RENTAL_TIERS, SEATS, getSeatById } from './roomData';
import { AuthSnapshot, AvatarPose, Gender, Lang, ProfileData, StickyNote } from './types';

export interface UIActions {
  onStartGame: (nickname: string, gender: Gender) => void;
  onToggleLanguage: () => void;
  onToggleSound: () => void;
  onChangeGender: (gender: Gender) => void;
  onSwitchOrCreateProfile: (nickname: string, gender: Gender, profileId?: string) => void;
  onActionStudy: () => void;
  onActionNap: () => void;
  onActionPenClick: () => void;
  onActionPageTurn: () => void;
  onActionBathroom: () => void;
  onTimerToggle: () => void;
  onTimerReset: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onCamReset: () => void;
  onFullscreen: () => void;
  onRentBooth: (seatId: string, hours: 1 | 3 | 12 | 24) => boolean;
  onAddNote: (seatId: string, text: string, color: StickyNote['color']) => boolean;
  onRemoveNote: (seatId: string, noteId: string) => boolean;
  onCompleteAd: () => void;
  onFocusSeat: (seatId: string) => void;
  onGoogleSignIn: () => Promise<{ ok: boolean; error?: string }>;
  onSendMagicLink: (email: string) => Promise<{ ok: boolean; error?: string }>;
  onSyncNow: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

export interface RoomContextSnapshot {
  profile: ProfileData;
  allProfiles: ProfileData[];
  lang: Lang;
  soundEnabled: boolean;
  pose: AvatarPose;
  seatId: string | null;
  timerSeconds: number;
  timerRunning: boolean;
  notesBySeat: Record<string, StickyNote[]>;
  auth: AuthSnapshot;
  seatOccupantName: (seatId: string) => { name: string; status: string; isDemo: boolean; isPlayer: boolean } | null;
}

export class UIManager {
  private actions: UIActions;
  private getSnapshot: () => RoomContextSnapshot;
  private activeModal: string | null = null;
  private adTimerHandle: number | null = null;
  private adSecondsLeft = 30;
  private selectedRentBoothId: string | null = null;
  private selectedNoteColor: StickyNote['color'] = '#fff19c';
  private titleSelectedGender: Gender = 'female';

  // Cached DOM references
  private titleScreen = document.getElementById('title-screen')!;
  private topBar = document.getElementById('top-bar')!;
  private bottomBar = document.getElementById('bottom-bar')!;
  private inputNickname = document.getElementById('input-nickname') as HTMLInputElement;
  private pickFemale = document.getElementById('pick-female')!;
  private pickMale = document.getElementById('pick-male')!;
  private btnStart = document.getElementById('btn-start')!;
  private btnTitleLang = document.getElementById('btn-title-lang')!;
  private btnTitleSync = document.getElementById('btn-title-sync')!;

  private timerDisplay = document.getElementById('timer-display')!;
  private timerDot = document.getElementById('timer-status-dot')!;
  private btnTimerToggle = document.getElementById('btn-timer-toggle')!;
  private btnTimerReset = document.getElementById('btn-timer-reset')!;

  private coinCount = document.getElementById('coin-count')!;
  private coinPill = document.getElementById('coin-pill')!;
  private toastContainer = document.getElementById('toast-container')!;

  private menuDrawer = document.getElementById('menu-drawer')!;
  private modalBackdrop = document.getElementById('modal-backdrop')!;
  private modalTitle = document.getElementById('modal-title')!;
  private modalBody = document.getElementById('modal-body')!;

  private stickyFloatBackdrop = document.getElementById('sticky-float-backdrop')!;
  private stickyFloatMeta = document.getElementById('sticky-float-meta')!;
  private stickyFloatText = document.getElementById('sticky-float-text')!;
  private stickyFloatClose = document.getElementById('sticky-float-close')!;

  private coinRewardFx = document.getElementById('coin-reward-fx')!;
  private coinRewardText = document.getElementById('coin-reward-text')!;

  private actStudy = document.getElementById('act-study') as HTMLButtonElement;
  private actNap = document.getElementById('act-nap') as HTMLButtonElement;
  private actPen = document.getElementById('act-pen') as HTMLButtonElement;
  private actPage = document.getElementById('act-page') as HTMLButtonElement;
  private actBathroom = document.getElementById('act-bathroom') as HTMLButtonElement;

  constructor(actions: UIActions, getSnapshot: () => RoomContextSnapshot) {
    this.actions = actions;
    this.getSnapshot = getSnapshot;
    this.bindEvents();
  }

  public getActiveModal(): string | null {
    return this.activeModal;
  }

  private bindEvents(): void {
    this.pickFemale.addEventListener('click', () => {
      this.titleSelectedGender = 'female';
      this.pickFemale.classList.add('active');
      this.pickMale.classList.remove('active');
    });

    this.pickMale.addEventListener('click', () => {
      this.titleSelectedGender = 'male';
      this.pickMale.classList.add('active');
      this.pickFemale.classList.remove('active');
    });

    this.btnTitleLang.addEventListener('click', () => {
      this.actions.onToggleLanguage();
    });

    this.btnTitleSync.addEventListener('click', () => {
      this.openAuthModal();
    });

    this.btnStart.addEventListener('click', () => {
      const snap = this.getSnapshot();
      const strings = t(snap.lang);
      const rawName = this.inputNickname.value.trim();
      const nickname = rawName || snap.profile.nickname || strings.defaultNickname;
      this.actions.onStartGame(nickname, this.titleSelectedGender);
    });

    this.inputNickname.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.btnStart.click();
      }
    });

    // Top bar
    document.getElementById('btn-menu')!.addEventListener('click', () => this.openDrawer());
    document.getElementById('btn-close-menu')!.addEventListener('click', () => this.closeDrawer());
    document.getElementById('drawer-backdrop')!.addEventListener('click', () => this.closeDrawer());

    this.btnTimerToggle.addEventListener('click', () => this.actions.onTimerToggle());
    this.btnTimerReset.addEventListener('click', () => this.actions.onTimerReset());

    document.getElementById('btn-zoom-in')!.addEventListener('click', () => this.actions.onZoomIn());
    document.getElementById('btn-zoom-out')!.addEventListener('click', () => this.actions.onZoomOut());
    document.getElementById('btn-cam-reset')!.addEventListener('click', () => this.actions.onCamReset());
    document.getElementById('btn-fullscreen')!.addEventListener('click', () => this.actions.onFullscreen());

    this.coinPill.addEventListener('click', () => this.openAdModal());

    // Bottom action bar
    this.actStudy.addEventListener('click', () => this.actions.onActionStudy());
    this.actNap.addEventListener('click', () => this.actions.onActionNap());
    this.actPen.addEventListener('click', () => this.actions.onActionPenClick());
    this.actPage.addEventListener('click', () => this.actions.onActionPageTurn());
    this.actBathroom.addEventListener('click', () => this.actions.onActionBathroom());

    // Drawer controls
    document.getElementById('btn-toggle-sound')!.addEventListener('click', () => this.actions.onToggleSound());
    document.getElementById('btn-toggle-lang')!.addEventListener('click', () => this.actions.onToggleLanguage());
    document.getElementById('menu-avatar-f')!.addEventListener('click', () => this.actions.onChangeGender('female'));
    document.getElementById('menu-avatar-m')!.addEventListener('click', () => this.actions.onChangeGender('male'));
    document.getElementById('btn-switch-profile')!.addEventListener('click', () => {
      this.closeDrawer();
      this.openProfileModal();
    });
    document.getElementById('menu-account-sync')!.addEventListener('click', () => {
      this.closeDrawer();
      this.openAuthModal();
    });
    document.getElementById('menu-rent-booth')!.addEventListener('click', () => {
      this.closeDrawer();
      this.openRentModal();
    });
    document.getElementById('menu-post-note')!.addEventListener('click', () => {
      this.closeDrawer();
      this.openNotePickerModal();
    });
    document.getElementById('menu-watch-ad')!.addEventListener('click', () => {
      this.closeDrawer();
      this.openAdModal();
    });

    // Modals
    document.getElementById('modal-close')!.addEventListener('click', () => this.closeModal());
    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) this.closeModal();
    });

    // Floating sticky note card
    this.stickyFloatClose.addEventListener('click', () => this.closeFloatingNote());
    this.stickyFloatBackdrop.addEventListener('click', (e) => {
      if (e.target === this.stickyFloatBackdrop) this.closeFloatingNote();
    });
  }

  public initTitleFromProfile(profile: ProfileData): void {
    this.titleSelectedGender = profile.gender;
    this.inputNickname.value = profile.nickname;
    this.pickFemale.classList.toggle('active', profile.gender === 'female');
    this.pickMale.classList.toggle('active', profile.gender === 'male');
  }

  public showGameplayHUD(): void {
    this.titleScreen.classList.add('hidden');
    this.topBar.classList.remove('hidden');
    this.bottomBar.classList.remove('hidden');
    this.syncAll();
  }

  public showTitleScreen(): void {
    this.titleScreen.classList.remove('hidden');
    this.topBar.classList.add('hidden');
    this.bottomBar.classList.add('hidden');
    this.closeDrawer();
    this.closeModal();
  }

  public showToast(message: string): void {
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = message;
    this.toastContainer.appendChild(el);
    while (this.toastContainer.children.length > 3) {
      this.toastContainer.firstChild?.remove();
    }
    window.setTimeout(() => {
      el.remove();
    }, 2600);
  }

  public playCoinRollAnimation(amount: number): void {
    this.coinRewardText.textContent = `+${amount}`;
    this.coinRewardFx.classList.remove('hidden');
    window.setTimeout(() => {
      this.coinRewardFx.classList.add('hidden');
    }, 1450);
  }

  public openDrawer(): void {
    this.syncAll();
    this.menuDrawer.classList.remove('hidden');
    this.menuDrawer.setAttribute('aria-hidden', 'false');
    this.activeModal = 'menu';
  }

  public closeDrawer(): void {
    this.menuDrawer.classList.add('hidden');
    this.menuDrawer.setAttribute('aria-hidden', 'true');
    if (this.activeModal === 'menu') this.activeModal = null;
  }

  public closeModal(): void {
    if (this.adTimerHandle !== null) {
      window.clearInterval(this.adTimerHandle);
      this.adTimerHandle = null;
    }
    this.modalBackdrop.classList.add('hidden');
    this.modalBody.innerHTML = '';
    this.activeModal = null;
  }

  public openFloatingNote(note: StickyNote, seatLabel: string): void {
    const snap = this.getSnapshot();
    const strings = t(snap.lang);
    const card = document.getElementById('sticky-float-card')!;
    card.style.background = `linear-gradient(165deg, ${note.color} 0%, #f1de7a 100%)`;
    this.stickyFloatMeta.textContent = `${seatLabel} · ${note.author}`;
    this.stickyFloatText.textContent = note.text;
    this.stickyFloatClose.textContent = strings.noteClose;
    this.stickyFloatBackdrop.classList.remove('hidden');
    this.activeModal = 'sticky-card';
  }

  public closeFloatingNote(): void {
    this.stickyFloatBackdrop.classList.add('hidden');
    if (this.activeModal === 'sticky-card') this.activeModal = null;
  }

  public syncAll(): void {
    const snap = this.getSnapshot();
    const strings = t(snap.lang);

    // Title screen localization
    document.getElementById('title-tagline')!.textContent = strings.tagline;
    document.getElementById('lbl-nickname')!.textContent = strings.nicknameLabel;
    this.inputNickname.placeholder = strings.nicknamePlaceholder;
    document.getElementById('lbl-avatar-pick')!.textContent = strings.avatarPickLabel;
    document.getElementById('lbl-female')!.textContent = strings.female;
    document.getElementById('lbl-male')!.textContent = strings.male;
    this.btnStart.textContent = strings.enterRoom;

    const lblTitleSync = document.getElementById('lbl-title-sync');
    if (lblTitleSync) {
      lblTitleSync.textContent =
        snap.auth.state === 'synced' ? strings.syncStatusSynced : strings.syncBtnLabel;
    }

    // Top bar
    this.coinCount.textContent = String(snap.profile.coins);

    // Timer display
    const mins = Math.floor(snap.timerSeconds / 60);
    const secs = snap.timerSeconds % 60;
    this.timerDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    this.timerDot.className = `status-dot ${snap.timerRunning ? 'running' : 'paused'}`;
    this.btnTimerToggle.textContent = snap.timerRunning ? '⏸' : '▶';

    // Bottom Action Bar
    this.actStudy.querySelector('.act-label')!.textContent = strings.actStudy;
    this.actNap.querySelector('.act-label')!.textContent = strings.actNap;
    this.actPen.querySelector('.act-label')!.textContent = strings.actPen;
    this.actPage.querySelector('.act-label')!.textContent = strings.actPage;
    this.actBathroom.querySelector('.act-label')!.textContent = strings.actBathroom;

    const isSeated = snap.pose === 'seated';
    const isNapping = snap.pose === 'nap';
    const isAwayOrStanding = snap.pose === 'away' || snap.pose === 'standing' || snap.pose === 'walking';

    this.actStudy.classList.toggle('active-state', isSeated);
    this.actNap.classList.toggle('active-state', isNapping);
    this.actBathroom.classList.toggle('active-state', snap.pose === 'away');

    this.actNap.disabled = isAwayOrStanding;
    this.actPen.disabled = isAwayOrStanding || isNapping;
    this.actPage.disabled = isAwayOrStanding || isNapping;

    // Hamburger Drawer
    const avatarImg = document.getElementById('drawer-avatar-img') as HTMLImageElement;
    avatarImg.src = snap.profile.gender === 'female' ? 'assets/sprites/avatar_female.png' : 'assets/sprites/avatar_male.png';
    document.getElementById('drawer-prof-name')!.textContent = snap.profile.nickname;
    document.getElementById('drawer-prof-coins')!.textContent = `${snap.profile.coins} ${strings.coinsUnit}`;

    const hasActiveRental = isBoothRentalActive(snap.profile);
    const rentedSeat = hasActiveRental ? getSeatById(snap.profile.rentedBoothId) : undefined;
    const boothText = rentedSeat
      ? snap.lang === 'ko'
        ? rentedSeat.labelKo
        : rentedSeat.labelEn
      : strings.freeSeat;
    document.getElementById('drawer-booth-status')!.textContent = boothText;
    document.getElementById('btn-switch-profile')!.textContent = strings.switchProfileBtn;

    const lblMenuSync = document.getElementById('lbl-menu-sync');
    if (lblMenuSync) lblMenuSync.textContent = strings.syncBtnLabel;
    const syncBadge = document.getElementById('drawer-sync-badge');
    if (syncBadge) {
      if (snap.auth.state === 'synced') {
        syncBadge.textContent = snap.lang === 'ko' ? '동기화' : 'Synced';
      } else if (snap.auth.state === 'syncing') {
        syncBadge.textContent = '...';
      } else if (snap.auth.state === 'error') {
        syncBadge.textContent = '!';
      } else {
        syncBadge.textContent = snap.lang === 'ko' ? '로컬' : 'Local';
      }
    }

    document.getElementById('lbl-sound')!.textContent = strings.soundLabel;
    const btnSound = document.getElementById('btn-toggle-sound')!;
    btnSound.textContent = snap.soundEnabled ? 'ON' : 'OFF';
    btnSound.classList.toggle('on', snap.soundEnabled);

    document.getElementById('lbl-lang')!.textContent = strings.langLabel;
    document.getElementById('btn-toggle-lang')!.textContent = snap.lang === 'ko' ? '한국어' : 'English';

    document.getElementById('lbl-menu-avatar')!.textContent = strings.avatarLabel;
    const fBtn = document.getElementById('menu-avatar-f')!;
    const mBtn = document.getElementById('menu-avatar-m')!;
    fBtn.textContent = strings.femaleShort;
    mBtn.textContent = strings.maleShort;
    fBtn.classList.toggle('active', snap.profile.gender === 'female');
    mBtn.classList.toggle('active', snap.profile.gender === 'male');

    document.getElementById('lbl-rent-booth')!.textContent = strings.rentBoothBtn;
    document.getElementById('lbl-post-note')!.textContent = strings.postNoteBtn;
    document.getElementById('lbl-watch-ad')!.textContent = strings.watchAdBtn;
    document.getElementById('lbl-shop')!.textContent = strings.shopBtn;
    document.getElementById('lbl-shop-soon')!.textContent = strings.shopSoon;
    document.getElementById('ad-quota-badge')!.textContent = `${Math.max(0, 5 - snap.profile.adCountToday)}/5`;
  }

  public openRentModal(preselectSeatId?: string): void {
    const snap = this.getSnapshot();
    const strings = t(snap.lang);
    this.activeModal = 'rent';
    this.modalTitle.textContent = strings.rentModalTitle;

    const booths = SEATS.filter((s) => s.kind === 'booth');
    const activeOwnedId = isBoothRentalActive(snap.profile) ? snap.profile.rentedBoothId : null;
    if (preselectSeatId) {
      this.selectedRentBoothId = preselectSeatId;
    } else if (activeOwnedId) {
      this.selectedRentBoothId = activeOwnedId;
    } else if (!this.selectedRentBoothId) {
      const firstFree = booths.find((b) => !snap.seatOccupantName(b.id));
      this.selectedRentBoothId = firstFree ? firstFree.id : booths[0].id;
    }

    const renderBody = () => {
      const cur = this.getSnapshot();
      const s = t(cur.lang);
      this.modalBody.innerHTML = '';

      const desc = document.createElement('p');
      desc.style.margin = '0';
      desc.style.color = '#e0d3bc';
      desc.textContent = s.rentDesc;
      this.modalBody.appendChild(desc);

      const ownedId = isBoothRentalActive(cur.profile) ? cur.profile.rentedBoothId : null;
      if (ownedId && cur.profile.rentedUntil) {
        const remMs = Math.max(0, cur.profile.rentedUntil - Date.now());
        const remMins = Math.ceil(remMs / 60000);
        const ownedInfo = document.createElement('div');
        ownedInfo.style.padding = '8px 10px';
        ownedInfo.style.background = 'rgba(255, 207, 112, 0.14)';
        ownedInfo.style.border = '1px solid #ffcf70';
        ownedInfo.style.borderRadius = '6px';
        const seatObj = getSeatById(ownedId);
        const seatLabel = seatObj ? (cur.lang === 'ko' ? seatObj.labelKo : seatObj.labelEn) : ownedId;
        ownedInfo.textContent = `${seatLabel} · ${s.remainingRental}: ${remMins}m`;
        this.modalBody.appendChild(ownedInfo);
      }

      const secBooth = document.createElement('div');
      secBooth.style.fontWeight = '700';
      secBooth.textContent = s.selectBooth;
      this.modalBody.appendChild(secBooth);

      const grid = document.createElement('div');
      grid.className = 'booth-grid';
      for (const booth of booths) {
        const occ = cur.seatOccupantName(booth.id);
        const isOwnedByPlayer = ownedId === booth.id;
        const isTakenByOther = Boolean(occ && !occ.isPlayer);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `booth-tile-btn ${this.selectedRentBoothId === booth.id ? 'selected' : ''} ${isTakenByOther ? 'taken' : ''}`;
        const label = cur.lang === 'ko' ? booth.labelKo : booth.labelEn;
        const sub = isOwnedByPlayer ? s.boothMineBadge : occ ? occ.name : s.openSeat;
        btn.innerHTML = `<strong>${label}</strong><span style="font-size:11px;color:${isOwnedByPlayer ? '#ffcf70' : '#cbbda4'}">${sub}</span>`;
        btn.addEventListener('click', () => {
          this.selectedRentBoothId = booth.id;
          renderBody();
        });
        grid.appendChild(btn);
      }
      this.modalBody.appendChild(grid);

      const blockedByOwnOther = Boolean(ownedId && this.selectedRentBoothId && this.selectedRentBoothId !== ownedId);
      const selectedOcc = this.selectedRentBoothId ? cur.seatOccupantName(this.selectedRentBoothId) : null;
      const blockedByOtherUser = Boolean(selectedOcc && !selectedOcc.isPlayer);

      if (blockedByOwnOther) {
        const warn = document.createElement('div');
        warn.style.fontSize = '12px';
        warn.style.color = '#ffb246';
        warn.textContent = s.alreadyOwnBooth;
        this.modalBody.appendChild(warn);
      } else if (blockedByOtherUser) {
        const warn = document.createElement('div');
        warn.style.fontSize = '12px';
        warn.style.color = '#ffb246';
        warn.textContent = s.boothOccupied;
        this.modalBody.appendChild(warn);
      }

      const secDur = document.createElement('div');
      secDur.style.fontWeight = '700';
      secDur.textContent = s.selectDuration;
      this.modalBody.appendChild(secDur);

      const tiers = document.createElement('div');
      tiers.className = 'tier-grid';
      for (const tier of RENTAL_TIERS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tier-btn';
        btn.innerHTML = `<span>${tier.hours}${s.hourUnit}</span><span class="tier-price">${tier.price} ${s.coinsUnit}</span>`;
        btn.disabled = cur.profile.coins < tier.price || blockedByOwnOther || blockedByOtherUser;
        btn.addEventListener('click', () => {
          if (!this.selectedRentBoothId) return;
          const ok = this.actions.onRentBooth(this.selectedRentBoothId, tier.hours);
          if (ok) this.closeModal();
        });
        tiers.appendChild(btn);
      }
      this.modalBody.appendChild(tiers);
    };

    renderBody();
    this.modalBackdrop.classList.remove('hidden');
  }

  public openNotePickerModal(): void {
    const snap = this.getSnapshot();
    const strings = t(snap.lang);
    this.activeModal = 'note-picker';
    this.modalTitle.textContent = strings.noteModalTitle;
    this.modalBody.innerHTML = '';

    const tip = document.createElement('p');
    tip.style.margin = '0';
    tip.textContent = strings.notePickTarget;
    this.modalBody.appendChild(tip);

    const grid = document.createElement('div');
    grid.className = 'booth-grid';
    for (const seat of SEATS) {
      const occ = snap.seatOccupantName(seat.id);
      const count = (snap.notesBySeat[seat.id] ?? []).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'booth-tile-btn';
      const label = snap.lang === 'ko' ? seat.labelKo : seat.labelEn;
      const who = occ ? occ.name : strings.openSeat;
      btn.innerHTML = `<strong>${label}</strong><span style="font-size:11px;color:#cbbda4">${who} · 📝 ${count}/8</span>`;
      btn.addEventListener('click', () => {
        this.actions.onFocusSeat(seat.id);
        this.openBoothInspector(seat.id);
      });
      grid.appendChild(btn);
    }
    this.modalBody.appendChild(grid);
    this.modalBackdrop.classList.remove('hidden');
  }

  public openBoothInspector(seatId: string): void {
    const snap = this.getSnapshot();
    const strings = t(snap.lang);
    const seat = getSeatById(seatId);
    if (!seat) return;

    this.activeModal = `booth:${seatId}`;
    const seatLabel = snap.lang === 'ko' ? seat.labelKo : seat.labelEn;
    const occ = snap.seatOccupantName(seatId);
    this.modalTitle.textContent = occ ? `${seatLabel} · ${occ.name}` : seatLabel;

    const renderBody = () => {
      const cur = this.getSnapshot();
      const s = t(cur.lang);
      const notes = cur.notesBySeat[seatId] ?? [];
      const canRemove = cur.profile.rentedBoothId === seatId && isBoothRentalActive(cur.profile);
      this.modalBody.innerHTML = '';

      if (notes.length === 0) {
        const empty = document.createElement('div');
        empty.style.color = '#cbbda4';
        empty.textContent = s.noteEmpty;
        this.modalBody.appendChild(empty);
      } else {
        const board = document.createElement('div');
        board.className = 'notes-board';
        for (const note of notes) {
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'note-thumb';
          card.style.background = note.color;
          card.innerHTML = `<span>${this.escapeHtml(note.text)}</span><span class="note-thumb-author">— ${this.escapeHtml(note.author)}</span>`;
          card.addEventListener('click', () => {
            this.openFloatingNote(note, seatLabel);
          });
          if (!canRemove) {
            board.appendChild(card);
            continue;
          }
          const wrap = document.createElement('div');
          wrap.className = 'note-thumb-wrap';
          wrap.appendChild(card);
          const remove = document.createElement('button');
          remove.type = 'button';
          remove.className = 'note-remove';
          remove.textContent = s.noteRemove;
          remove.addEventListener('click', () => {
            if (this.actions.onRemoveNote(seatId, note.id)) renderBody();
          });
          wrap.appendChild(remove);
          board.appendChild(wrap);
        }
        this.modalBody.appendChild(board);
      }

      // Composer
      const composer = document.createElement('div');
      composer.className = 'note-compose-box';

      const textarea = document.createElement('textarea');
      textarea.rows = 2;
      textarea.maxLength = 40;
      textarea.placeholder = s.notePlaceholder;

      const rowBottom = document.createElement('div');
      rowBottom.style.display = 'flex';
      rowBottom.style.justifyContent = 'space-between';
      rowBottom.style.alignItems = 'center';
      rowBottom.style.gap = '8px';

      const swatches = document.createElement('div');
      swatches.className = 'color-swatches';
      const colors: StickyNote['color'][] = ['#fff19c', '#c8f0d4', '#ffd1c7', '#cde8ff'];
      for (const c of colors) {
        const sw = document.createElement('button');
        sw.type = 'button';
        sw.className = `swatch-btn ${this.selectedNoteColor === c ? 'active' : ''}`;
        sw.style.background = c;
        sw.addEventListener('click', () => {
          this.selectedNoteColor = c;
          renderBody();
        });
        swatches.appendChild(sw);
      }

      const charCount = document.createElement('span');
      charCount.style.fontSize = '11px';
      charCount.style.color = '#cbbda4';
      charCount.textContent = `0/40`;
      textarea.addEventListener('input', () => {
        charCount.textContent = `${textarea.value.length}/40`;
      });

      const submitBtn = document.createElement('button');
      submitBtn.type = 'button';
      submitBtn.className = 'wood-btn mini-text-btn';
      submitBtn.textContent = s.noteSubmit;
      submitBtn.disabled = notes.length >= 8;
      submitBtn.addEventListener('click', () => {
        const ok = this.actions.onAddNote(seatId, textarea.value, this.selectedNoteColor);
        if (ok) renderBody();
      });

      rowBottom.appendChild(swatches);
      rowBottom.appendChild(charCount);
      rowBottom.appendChild(submitBtn);

      composer.appendChild(textarea);
      composer.appendChild(rowBottom);
      this.modalBody.appendChild(composer);

      // Quick rent button if it's an unrented private booth
      if (seat.kind === 'booth' && !occ) {
        const rentShortcut = document.createElement('button');
        rentShortcut.type = 'button';
        rentShortcut.className = 'drawer-action-btn highlight';
        rentShortcut.textContent = `🪑 ${s.rentBoothBtn}`;
        rentShortcut.addEventListener('click', () => {
          this.openRentModal(seatId);
        });
        this.modalBody.appendChild(rentShortcut);
      }
    };

    renderBody();
    this.modalBackdrop.classList.remove('hidden');
  }

  public openAdModal(): void {
    const snap = this.getSnapshot();
    const strings = t(snap.lang);
    if (snap.profile.adCountToday >= 5) {
      this.showToast(strings.adQuotaEmpty);
      return;
    }

    this.activeModal = 'ad';
    this.adSecondsLeft = 30;
    this.modalTitle.textContent = strings.adModalTitle;
    this.modalBody.innerHTML = '';

    const box = document.createElement('div');
    box.className = 'ad-box';

    const title = document.createElement('div');
    title.style.fontWeight = '700';
    title.style.color = '#ffcf70';
    title.textContent = strings.adSponsorTitle;

    const desc = document.createElement('p');
    desc.style.margin = '0';
    desc.style.fontSize = '12px';
    desc.style.color = '#dbe3f0';
    desc.textContent = strings.adSponsorDesc;

    const track = document.createElement('div');
    track.className = 'ad-progress-track';
    const fill = document.createElement('div');
    fill.className = 'ad-progress-fill';
    track.appendChild(fill);

    const countdown = document.createElement('div');
    countdown.style.fontFamily = 'var(--font-mono)';
    countdown.style.fontSize = '18px';
    countdown.style.fontWeight = '700';
    countdown.textContent = `${strings.adWatching}: ${this.adSecondsLeft}s`;

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'wood-btn mini-text-btn';
    cancelBtn.style.alignSelf = 'center';
    cancelBtn.textContent = strings.adCancel;
    cancelBtn.addEventListener('click', () => this.closeModal());

    box.appendChild(title);
    box.appendChild(desc);
    box.appendChild(track);
    box.appendChild(countdown);
    box.appendChild(cancelBtn);
    this.modalBody.appendChild(box);
    this.modalBackdrop.classList.remove('hidden');

    this.adTimerHandle = window.setInterval(() => {
      this.adSecondsLeft = Math.max(0, this.adSecondsLeft - 1);
      const pct = ((30 - this.adSecondsLeft) / 30) * 100;
      fill.style.width = `${pct}%`;
      countdown.textContent = `${strings.adWatching}: ${this.adSecondsLeft}s`;
      if (this.adSecondsLeft <= 0) {
        if (this.adTimerHandle !== null) {
          window.clearInterval(this.adTimerHandle);
          this.adTimerHandle = null;
        }
        this.closeModal();
        this.actions.onCompleteAd();
      }
    }, 1000);
  }

  public openProfileModal(): void {
    const snap = this.getSnapshot();
    const strings = t(snap.lang);
    this.activeModal = 'profile';
    this.modalTitle.textContent = strings.profileModalTitle;
    this.modalBody.innerHTML = '';

    const switchLbl = document.createElement('div');
    switchLbl.style.fontWeight = '700';
    switchLbl.textContent = strings.profileSwitchLabel;
    this.modalBody.appendChild(switchLbl);

    const list = document.createElement('div');
    list.className = 'booth-grid';
    for (const p of snap.allProfiles) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `booth-tile-btn ${p.id === snap.profile.id ? 'selected' : ''}`;
      btn.innerHTML = `<strong>${this.escapeHtml(p.nickname)}</strong><span style="font-size:11px;color:#ffcf70">${p.coins} ${strings.coinsUnit}</span>`;
      btn.addEventListener('click', () => {
        this.actions.onSwitchOrCreateProfile(p.nickname, p.gender, p.id);
        this.closeModal();
      });
      list.appendChild(btn);
    }
    this.modalBody.appendChild(list);

    const createBox = document.createElement('div');
    createBox.className = 'note-compose-box';
    const lbl = document.createElement('div');
    lbl.style.fontWeight = '700';
    lbl.textContent = strings.profileCreateTitle;

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.maxLength = 12;
    inp.placeholder = strings.nicknamePlaceholder;
    inp.style.background = '#1a120d';
    inp.style.border = '2px solid #593b27';
    inp.style.borderRadius = '6px';
    inp.style.padding = '8px';
    inp.style.color = '#f7eedc';
    inp.style.fontFamily = 'var(--font-ui)';

    let chosenGender: Gender = snap.profile.gender;
    const gRow = document.createElement('div');
    gRow.style.display = 'flex';
    gRow.style.gap = '8px';
    gRow.style.alignItems = 'center';

    const btnF = document.createElement('button');
    btnF.type = 'button';
    btnF.className = `seg-btn ${chosenGender === 'female' ? 'active' : ''}`;
    btnF.textContent = strings.female;
    const btnM = document.createElement('button');
    btnM.type = 'button';
    btnM.className = `seg-btn ${chosenGender === 'male' ? 'active' : ''}`;
    btnM.textContent = strings.male;

    btnF.addEventListener('click', () => {
      chosenGender = 'female';
      btnF.classList.add('active');
      btnM.classList.remove('active');
    });
    btnM.addEventListener('click', () => {
      chosenGender = 'male';
      btnM.classList.add('active');
      btnF.classList.remove('active');
    });

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'wood-btn mini-text-btn';
    saveBtn.style.marginLeft = 'auto';
    saveBtn.textContent = strings.profileSaveBtn;
    saveBtn.addEventListener('click', () => {
      const nick = inp.value.trim();
      if (!nick) return;
      this.actions.onSwitchOrCreateProfile(nick, chosenGender);
      this.closeModal();
    });

    gRow.appendChild(btnF);
    gRow.appendChild(btnM);
    gRow.appendChild(saveBtn);
    createBox.appendChild(lbl);
    createBox.appendChild(inp);
    createBox.appendChild(gRow);
    this.modalBody.appendChild(createBox);
    this.modalBackdrop.classList.remove('hidden');
  }

  public openAuthModal(): void {
    this.activeModal = 'auth';
    const renderBody = () => {
      const snap = this.getSnapshot();
      const strings = t(snap.lang);
      const auth = snap.auth;
      this.modalTitle.textContent = strings.syncModalTitle;
      this.modalBody.innerHTML = '';

      const desc = document.createElement('p');
      desc.style.margin = '0';
      desc.style.color = '#e0d3bc';
      desc.style.lineHeight = '1.45';
      desc.textContent = strings.syncDesc;
      this.modalBody.appendChild(desc);

      const banner = document.createElement('div');
      banner.className = 'sync-status-banner';

      const pill = document.createElement('div');
      pill.className = 'sync-status-pill';
      let statusLabel = strings.syncStatusUnconfigured;
      let icon = '💾';
      if (auth.configured) {
        if (auth.state === 'synced') {
          statusLabel = strings.syncStatusSynced;
          icon = '☁️';
        } else if (auth.state === 'syncing') {
          statusLabel = strings.syncStatusSyncing;
          icon = '🔄';
        } else if (auth.state === 'error') {
          statusLabel = strings.syncStatusError;
          icon = '⚠️';
        } else {
          statusLabel = strings.syncStatusSignedOut;
          icon = '💾';
        }
      }
      pill.textContent = `${icon} ${statusLabel}`;
      banner.appendChild(pill);

      if (auth.userId) {
        const acct = document.createElement('div');
        acct.style.fontSize = '11px';
        acct.style.color = '#cbbda4';
        const providerTag = auth.provider ? auth.provider.toUpperCase() : 'AUTH';
        acct.textContent = `${strings.syncAccountLabel}: ${auth.displayEmail || auth.userId.slice(0, 8)} (${providerTag})`;
        banner.appendChild(acct);
      }

      if (auth.lastSyncedAt) {
        const ts = document.createElement('div');
        ts.style.fontSize = '11px';
        ts.style.color = '#cbbda4';
        ts.textContent = `${strings.syncLastUpdated}: ${new Date(auth.lastSyncedAt).toLocaleTimeString()}`;
        banner.appendChild(ts);
      }

      if (auth.errorMsg) {
        const errEl = document.createElement('div');
        errEl.style.fontSize = '11px';
        errEl.style.color = '#ff9c7a';
        errEl.textContent = auth.errorMsg;
        banner.appendChild(errEl);
      }

      this.modalBody.appendChild(banner);

      if (!auth.configured) {
        const hint = document.createElement('div');
        hint.style.padding = '10px 12px';
        hint.style.borderRadius = '8px';
        hint.style.background = 'rgba(255, 207, 112, 0.1)';
        hint.style.border = '1px solid rgba(255, 207, 112, 0.45)';
        hint.style.fontSize = '12px';
        hint.style.lineHeight = '1.5';
        hint.style.color = '#f7eedc';
        hint.textContent = strings.syncUnconfiguredHint;
        this.modalBody.appendChild(hint);
        return;
      }

      if (auth.userId) {
        const row = document.createElement('div');
        row.style.display = 'grid';
        row.style.gridTemplateColumns = '1fr 1fr';
        row.style.gap = '8px';

        const syncBtn = document.createElement('button');
        syncBtn.type = 'button';
        syncBtn.className = 'wood-btn mini-text-btn';
        syncBtn.style.padding = '10px';
        syncBtn.textContent = `🔄 ${strings.syncNowBtn}`;
        syncBtn.addEventListener('click', async () => {
          syncBtn.disabled = true;
          await this.actions.onSyncNow();
          if (this.activeModal === 'auth') renderBody();
        });

        const signOutBtn = document.createElement('button');
        signOutBtn.type = 'button';
        signOutBtn.className = 'wood-btn mini-text-btn';
        signOutBtn.style.padding = '10px';
        signOutBtn.textContent = strings.syncSignOutBtn;
        signOutBtn.addEventListener('click', async () => {
          await this.actions.onSignOut();
          if (this.activeModal === 'auth') renderBody();
        });

        row.appendChild(syncBtn);
        row.appendChild(signOutBtn);
        this.modalBody.appendChild(row);
        return;
      }

      // Signed out + Supabase configured: Google Sign-In + Email Magic Link
      const googleBtn = document.createElement('button');
      googleBtn.type = 'button';
      googleBtn.className = 'google-btn';
      googleBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.7-4.9 6.8-4.9z"/></svg><span>${this.escapeHtml(strings.syncGoogleBtn)}</span>`;
      googleBtn.addEventListener('click', async () => {
        googleBtn.disabled = true;
        const res = await this.actions.onGoogleSignIn();
        if (!res.ok) {
          googleBtn.disabled = false;
          this.showToast(res.error || strings.syncStatusError);
        }
      });
      this.modalBody.appendChild(googleBtn);

      const div = document.createElement('div');
      div.className = 'sync-divider';
      div.textContent = strings.syncOrEmail;
      this.modalBody.appendChild(div);

      const emailBox = document.createElement('div');
      emailBox.className = 'note-compose-box';

      const emailInput = document.createElement('input');
      emailInput.type = 'email';
      emailInput.className = 'sync-input';
      emailInput.placeholder = strings.syncEmailPlaceholder;

      const feedback = document.createElement('div');
      feedback.style.fontSize = '11px';
      feedback.style.color = '#ffcf70';
      feedback.style.display = 'none';

      const sendBtn = document.createElement('button');
      sendBtn.type = 'button';
      sendBtn.className = 'wood-btn mini-text-btn';
      sendBtn.textContent = strings.syncSendLinkBtn;
      sendBtn.addEventListener('click', async () => {
        const email = emailInput.value.trim();
        if (!email || !email.includes('@')) {
          feedback.style.display = 'block';
          feedback.style.color = '#ff9c7a';
          feedback.textContent = strings.syncInvalidEmail;
          return;
        }
        sendBtn.disabled = true;
        const res = await this.actions.onSendMagicLink(email);
        sendBtn.disabled = false;
        feedback.style.display = 'block';
        if (res.ok) {
          feedback.style.color = '#c8f0d4';
          feedback.textContent = strings.syncLinkSent;
        } else {
          feedback.style.color = '#ff9c7a';
          feedback.textContent = res.error || strings.syncStatusError;
        }
      });

      emailBox.appendChild(emailInput);
      emailBox.appendChild(sendBtn);
      emailBox.appendChild(feedback);
      this.modalBody.appendChild(emailBox);
    };

    renderBody();
    this.modalBackdrop.classList.remove('hidden');
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
