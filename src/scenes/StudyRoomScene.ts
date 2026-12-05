import Phaser from 'phaser';
import { t } from '../i18n';
import { GridPoint, RoomPathfinder } from '../pathfinding';
import {
  DEMO_CHARACTERS,
  FLOOR_DECORS,
  GRID_SIZE,
  SEATS,
  TILE_H,
  TILE_W,
  getSeatById,
  gridToIso,
  isoToGrid,
} from '../roomData';
import { AvatarPose, Gender, Lang, SeatDef, StickyNote } from '../types';

export interface SceneCallbacks {
  getLang: () => Lang;
  getPlayerInfo: () => {
    nickname: string;
    gender: Gender;
    rentedBoothId: string | null;
    rentedUntil: number | null;
    preferredSeatId: string | null;
  };
  getNotesBySeat: () => Record<string, StickyNote[]>;
  canInteractWorld: () => boolean;
  onSeatTapped: (seat: SeatDef) => void;
  onFloorWalkStarted: () => void;
  onPlayerArrivedAtSeat: (seat: SeatDef) => void;
  onFootstep: () => void;
  onSeatOccupiedTap: (seat: SeatDef) => void;
  onNoteClusterTap?: (seat: SeatDef) => void;
  onPrivateBoothBlocked?: (seat: SeatDef, reason: 'occupied' | 'unrented' | 'already_rented_other') => void;
}

interface ActorEntity {
  id: string;
  name: string;
  gender: Gender;
  pose: AvatarPose;
  gridX: number;
  gridY: number;
  worldX: number;
  worldY: number;
  facing: 'sw' | 'se';
  seatId: string | null;
  path: GridPoint[];
  targetSeat: SeatDef | null;
  sprite: Phaser.GameObjects.Sprite;
  nameBg: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  napText: Phaser.GameObjects.Text;
  footstepAccum: number;
}

interface DemoRuntime extends ActorEntity {
  homeSeatId: string;
  stateTimer: number;
  awayGoingToSeat: boolean;
}

interface SeatVisual {
  seat: SeatDef;
  deskSprite: Phaser.GameObjects.Image;
  chairSprite: Phaser.GameObjects.Image;
  noteCluster: Phaser.GameObjects.Image;
  awayTagBg: Phaser.GameObjects.Graphics;
  awayTagText: Phaser.GameObjects.Text;
  ownerRing: Phaser.GameObjects.Graphics;
}

const AVATAR_BASE_SCALE = 0.38;

export class StudyRoomScene extends Phaser.Scene {
  private callbacks!: SceneCallbacks;
  private pathfinder = new RoomPathfinder();

  private playerActor!: ActorEntity;
  private demoActors: DemoRuntime[] = [];
  private seatVisuals = new Map<string, SeatVisual>();
  private hoverDiamond!: Phaser.GameObjects.Graphics;
  private pathDots: Phaser.GameObjects.Graphics[] = [];

  // Camera pan/zoom state
  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartScrollX = 0;
  private camStartScrollY = 0;
  private dragMovedDist = 0;
  private pinchPrevDist = 0;
  private defaultZoom = 1;
  private roomCenterX = 0;
  private roomCenterY = 0;

  constructor() {
    super('StudyRoomScene');
  }

  public setCallbacks(cb: SceneCallbacks): void {
    this.callbacks = cb;
  }

  public preload(): void {
    this.load.image('avatar_female', 'assets/sprites/avatar_female.png');
    this.load.image('avatar_female_seated', 'assets/sprites/avatar_female_seated.png');
    this.load.image('avatar_female_nap', 'assets/sprites/avatar_female_nap.png');
    this.load.image('avatar_male', 'assets/sprites/avatar_male.png');
    this.load.image('avatar_male_seated', 'assets/sprites/avatar_male_seated.png');
    this.load.image('avatar_male_nap', 'assets/sprites/avatar_male_nap.png');

    this.load.spritesheet('avatar_female_walk', 'assets/sprites/avatar_female_walk_8x4.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
    this.load.spritesheet('avatar_male_walk', 'assets/sprites/avatar_male_walk_8x4.png', {
      frameWidth: 256,
      frameHeight: 256,
    });

    this.load.image('booth_cubicle', 'assets/sprites/booth_cubicle.png');
    this.load.image('open_desk', 'assets/sprites/open_desk.png');
    this.load.image('wooden_chair', 'assets/sprites/wooden_chair.png');
    this.load.image('water_cooler', 'assets/sprites/water_cooler.png');
    this.load.image('potted_plant', 'assets/sprites/potted_plant.png');
    this.load.image('wall_clock', 'assets/sprites/wall_clock.png');
    this.load.image('wood_floor_tile', 'assets/sprites/wood_floor_tile.png');
    this.load.image('sticky_notes_cluster', 'assets/sprites/sticky_notes_cluster.png');
  }

  public create(): void {
    this.seatVisuals.clear();
    this.demoActors = [];
    this.pathDots = [];

    this.input.addPointer(1); // Enable 2nd pointer for pinch-to-zoom

    this.createAnimations();
    this.createLampGlowTexture();
    this.buildIsoRoom();
    this.buildFurnitureAndSeats();
    this.buildHoverIndicator();
    this.spawnDemoCharacters();
    this.spawnPlayer();

    this.setupCameraAndInput();
    this.refreshSeatVisuals();
  }

  private createAnimations(): void {
    if (!this.anims.exists('female_walk')) {
      this.anims.create({
        key: 'female_walk',
        frames: this.anims.generateFrameNumbers('avatar_female_walk', { start: 3, end: 22 }),
        frameRate: 10,
        repeat: -1,
      });
    }
    if (!this.anims.exists('male_walk')) {
      this.anims.create({
        key: 'male_walk',
        frames: this.anims.generateFrameNumbers('avatar_male_walk', { start: 4, end: 25 }),
        frameRate: 10,
        repeat: -1,
      });
    }
  }

  private createLampGlowTexture(): void {
    if (this.textures.exists('lamp_glow')) return;
    const size = 128;
    const canvasTex = this.textures.createCanvas('lamp_glow', size, size);
    if (!canvasTex) return;
    const ctx = canvasTex.getContext();
    const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 207, 112, 0.38)');
    grad.addColorStop(0.5, 'rgba(255, 178, 70, 0.14)');
    grad.addColorStop(1, 'rgba(255, 178, 70, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    canvasTex.refresh();
  }

  private buildIsoRoom(): void {
    // Dark blue-grey cozy evening study backdrop
    this.cameras.main.setBackgroundColor('#1b2230');

    // Bake isometric wooden floor texture from wood_floor_tile.png if not cached
    const minX = -(GRID_SIZE) * (TILE_W * 0.5) - 40;
    const maxX = GRID_SIZE * (TILE_W * 0.5) + 40;
    const minY = -40;
    const maxY = GRID_SIZE * TILE_H + 80;
    const texW = Math.ceil(maxX - minX);
    const texH = Math.ceil(maxY - minY);

    if (!this.textures.exists('iso_floor_baked')) {
      const floorTex = this.textures.createCanvas('iso_floor_baked', texW, texH);
      if (floorTex) {
        const ctx = floorTex.getContext();
        const woodImg = this.textures.get('wood_floor_tile').getSourceImage() as HTMLImageElement;

        const cTop = gridToIso(0.5, 0.5);
        const cRight = gridToIso(GRID_SIZE - 1.5, 0.5);
        const cBottom = gridToIso(GRID_SIZE - 1.5, GRID_SIZE - 1.5);
        const cLeft = gridToIso(0.5, GRID_SIZE - 1.5);

        const ox = -minX;
        const oy = -minY;

        ctx.save();
        // Outer drop shadow under floor slab
        ctx.beginPath();
        ctx.moveTo(cTop.x + ox, cTop.y + oy);
        ctx.lineTo(cRight.x + ox, cRight.y + oy);
        ctx.lineTo(cBottom.x + ox, cBottom.y + oy + 14);
        ctx.lineTo(cLeft.x + ox, cLeft.y + oy + 14);
        ctx.closePath();
        ctx.fillStyle = '#121620';
        ctx.fill();

        // Clip diamond floor polygon
        ctx.beginPath();
        ctx.moveTo(cTop.x + ox, cTop.y + oy);
        ctx.lineTo(cRight.x + ox, cRight.y + oy);
        ctx.lineTo(cBottom.x + ox, cBottom.y + oy);
        ctx.lineTo(cLeft.x + ox, cLeft.y + oy);
        ctx.closePath();
        ctx.clip();

        // Fill tiled wood planks warped slightly along iso axis
        if (woodImg) {
          const pattern = ctx.createPattern(woodImg, 'repeat');
          if (pattern) {
            ctx.save();
            ctx.translate(ox, oy);
            ctx.transform(0.5, 0.25, -0.5, 0.25, 0, 0);
            ctx.fillStyle = pattern;
            ctx.fillRect(-1600, -1600, 3200, 3200);
            ctx.restore();
          }
        }

        // Warm ambient vignette over wood
        const grad = ctx.createRadialGradient(
          (cTop.x + cBottom.x) * 0.5 + ox,
          (cTop.y + cBottom.y) * 0.5 + oy,
          60,
          (cTop.x + cBottom.x) * 0.5 + ox,
          (cTop.y + cBottom.y) * 0.5 + oy,
          560
        );
        grad.addColorStop(0, 'rgba(255, 200, 120, 0.08)');
        grad.addColorStop(1, 'rgba(20, 24, 36, 0.36)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, texW, texH);
        ctx.restore();

        // Subtle iso floor tile lines
        ctx.strokeStyle = 'rgba(30, 18, 10, 0.14)';
        ctx.lineWidth = 1;
        for (let i = 1; i <= GRID_SIZE - 2; i++) {
          const a = gridToIso(i - 0.5, 0.5);
          const b = gridToIso(i - 0.5, GRID_SIZE - 1.5);
          ctx.beginPath();
          ctx.moveTo(a.x + ox, a.y + oy);
          ctx.lineTo(b.x + ox, b.y + oy);
          ctx.stroke();

          const c = gridToIso(0.5, i - 0.5);
          const d = gridToIso(GRID_SIZE - 1.5, i - 0.5);
          ctx.beginPath();
          ctx.moveTo(c.x + ox, c.y + oy);
          ctx.lineTo(d.x + ox, d.y + oy);
          ctx.stroke();
        }

        // Wood floor edge thickness (left & right front faces)
        ctx.fillStyle = '#5c3c26';
        ctx.beginPath();
        ctx.moveTo(cLeft.x + ox, cLeft.y + oy);
        ctx.lineTo(cBottom.x + ox, cBottom.y + oy);
        ctx.lineTo(cBottom.x + ox, cBottom.y + oy + 14);
        ctx.lineTo(cLeft.x + ox, cLeft.y + oy + 14);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#1d130d';
        ctx.stroke();

        ctx.fillStyle = '#472d1c';
        ctx.beginPath();
        ctx.moveTo(cBottom.x + ox, cBottom.y + oy);
        ctx.lineTo(cRight.x + ox, cRight.y + oy);
        ctx.lineTo(cRight.x + ox, cRight.y + oy + 14);
        ctx.lineTo(cBottom.x + ox, cBottom.y + oy + 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        floorTex.refresh();
      }
    }

    const floorImg = this.add.image(minX + texW * 0.5, minY + texH * 0.5, 'iso_floor_baked');
    floorImg.setDepth(1);

    // Back walls (North-West & North-East)
    const wallG = this.add.graphics().setDepth(5);
    const wallH = 128;
    const wainscotH = 44;

    const topCorner = gridToIso(0.5, 0.5);
    const leftCorner = gridToIso(0.5, GRID_SIZE - 1.5);
    const rightCorner = gridToIso(GRID_SIZE - 1.5, 0.5);

    // Left Back Wall (dark blue-grey acoustic upper + warm wood lower)
    wallG.fillStyle(0x323d52, 1);
    wallG.beginPath();
    wallG.moveTo(leftCorner.x, leftCorner.y);
    wallG.lineTo(topCorner.x, topCorner.y);
    wallG.lineTo(topCorner.x, topCorner.y - wallH);
    wallG.lineTo(leftCorner.x, leftCorner.y - wallH);
    wallG.closePath();
    wallG.fillPath();

    wallG.fillStyle(0x744b2e, 1);
    wallG.beginPath();
    wallG.moveTo(leftCorner.x, leftCorner.y);
    wallG.lineTo(topCorner.x, topCorner.y);
    wallG.lineTo(topCorner.x, topCorner.y - wainscotH);
    wallG.lineTo(leftCorner.x, leftCorner.y - wainscotH);
    wallG.closePath();
    wallG.fillPath();

    // Right Back Wall
    wallG.fillStyle(0x2a3346, 1);
    wallG.beginPath();
    wallG.moveTo(topCorner.x, topCorner.y);
    wallG.lineTo(rightCorner.x, rightCorner.y);
    wallG.lineTo(rightCorner.x, rightCorner.y - wallH);
    wallG.lineTo(topCorner.x, topCorner.y - wallH);
    wallG.closePath();
    wallG.fillPath();

    wallG.fillStyle(0x5d3b24, 1);
    wallG.beginPath();
    wallG.moveTo(topCorner.x, topCorner.y);
    wallG.lineTo(rightCorner.x, rightCorner.y);
    wallG.lineTo(rightCorner.x, rightCorner.y - wainscotH);
    wallG.lineTo(topCorner.x, topCorner.y - wainscotH);
    wallG.closePath();
    wallG.fillPath();

    // Crisp 1px dark outlines & warm top cornice trim on walls
    wallG.lineStyle(4, 0x5c3c24, 1);
    wallG.lineBetween(leftCorner.x, leftCorner.y - wallH + 2, topCorner.x, topCorner.y - wallH + 2);
    wallG.lineBetween(topCorner.x, topCorner.y - wallH + 2, rightCorner.x, rightCorner.y - wallH + 2);

    wallG.lineStyle(2, 0x1b1410, 1);
    wallG.beginPath();
    wallG.moveTo(leftCorner.x, leftCorner.y);
    wallG.lineTo(leftCorner.x, leftCorner.y - wallH);
    wallG.lineTo(topCorner.x, topCorner.y - wallH);
    wallG.lineTo(rightCorner.x, rightCorner.y - wallH);
    wallG.lineTo(rightCorner.x, rightCorner.y);
    wallG.strokePath();
    wallG.lineBetween(topCorner.x, topCorner.y, topCorner.x, topCorner.y - wallH);
    wallG.lineStyle(2, 0x3a2415, 1);
    wallG.lineBetween(leftCorner.x, leftCorner.y - wainscotH, topCorner.x, topCorner.y - wainscotH);
    wallG.lineBetween(topCorner.x, topCorner.y - wainscotH, rightCorner.x, rightCorner.y - wainscotH);

    // Wall Clock mounted on back-right wall above booth B3, facing inward toward room center
    const clockBase = gridToIso(7, 0.5);
    const clock = this.add.image(clockBase.x, clockBase.y - 78, 'wall_clock');
    clock.setScale(0.23).setDepth(8).setFlipX(true);

    // Compute room center for camera framing
    const center = gridToIso(6.5, 6.5);
    this.roomCenterX = center.x;
    this.roomCenterY = center.y - 24;
  }

  private buildFurnitureAndSeats(): void {
    // Floor Decor (plants, water cooler)
    for (const d of FLOOR_DECORS) {
      const pos = gridToIso(d.gridX, d.gridY);
      const sp = this.add.image(pos.x, pos.y + 8, d.key);
      sp.setOrigin(0.5, 0.85);
      sp.setScale(d.scale);
      if (d.flipX) sp.setFlipX(true);
      sp.setDepth((d.gridX + d.gridY) * 10 + 4);
    }

    // Seats & Desks
    for (const seat of SEATS) {
      const deskPos = gridToIso(seat.deskGridX, seat.deskGridY);
      const seatPos = gridToIso(seat.seatGridX, seat.seatGridY);
      const flip = seat.facing === 'se';

      // Warm amber desk lamp glow
      const glow = this.add.image(deskPos.x, deskPos.y - 28, 'lamp_glow');
      glow.setBlendMode(Phaser.BlendModes.ADD);
      glow.setScale(seat.kind === 'booth' ? 1.15 : 0.95);
      glow.setDepth((seat.deskGridX + seat.deskGridY) * 10 + 1);

      // Desk / Booth sprite
      const texKey = seat.kind === 'booth' ? 'booth_cubicle' : 'open_desk';
      const deskSprite = this.add.image(deskPos.x, deskPos.y + 12, texKey);
      deskSprite.setOrigin(0.5, 0.82);
      deskSprite.setScale(seat.kind === 'booth' ? 0.45 : 0.39);
      deskSprite.setFlipX(seat.kind === 'open' ? !flip : flip);
      deskSprite.setDepth((seat.deskGridX + seat.deskGridY) * 10 + 2);
      deskSprite.setInteractive({ useHandCursor: true });

      // Chair sprite tucked neatly in front of desk, facing inward toward desk
      const tuckX = flip ? -14 : 14;
      const tuckY = -6;
      const chairSprite = this.add.image(seatPos.x + tuckX, seatPos.y + tuckY, 'wooden_chair');
      chairSprite.setOrigin(0.5, 0.82);
      chairSprite.setScale(0.26);
      chairSprite.setFlipX(flip);
      chairSprite.setDepth((seat.seatGridX + seat.seatGridY) * 10 + 6);
      chairSprite.setInteractive({ useHandCursor: true });

      // Sticky notes cluster on desk surface
      const noteCluster = this.add.image(
        deskPos.x + (seat.kind === 'booth' ? (flip ? 4 : -4) : (flip ? -16 : 16)),
        deskPos.y - (seat.kind === 'booth' ? 34 : 26),
        'sticky_notes_cluster'
      );
      noteCluster.setScale(0.105);
      noteCluster.setDepth((seat.deskGridX + seat.deskGridY) * 10 + 6);
      noteCluster.setInteractive({ useHandCursor: true });

      // Owner highlight ring on floor
      const ownerRing = this.add.graphics();
      ownerRing.setDepth(4);

      // "Away" floating tag on empty chair
      const awayTagBg = this.add.graphics().setDepth(900);
      const awayTagText = this.add
        .text(seatPos.x + tuckX, seatPos.y - 48, '', {
          fontFamily: 'SpaceMono, Apple SD Gothic Neo, Malgun Gothic, sans-serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#ffcf70',
        })
        .setOrigin(0.5)
        .setDepth(901);

      const handleTap = () => {
        if (this.dragMovedDist > 8) return;
        if (!this.callbacks.canInteractWorld()) return;
        this.handleSeatOrBoothClick(seat);
      };
      deskSprite.on('pointerup', handleTap);
      chairSprite.on('pointerup', handleTap);
      noteCluster.on('pointerup', () => {
        if (this.dragMovedDist > 8) return;
        if (!this.callbacks.canInteractWorld()) return;
        if (this.callbacks.onNoteClusterTap) {
          this.callbacks.onNoteClusterTap(seat);
        } else {
          this.callbacks.onSeatOccupiedTap(seat);
        }
      });

      this.seatVisuals.set(seat.id, {
        seat,
        deskSprite,
        chairSprite,
        noteCluster,
        awayTagBg,
        awayTagText,
        ownerRing,
      });
    }
  }

  private buildHoverIndicator(): void {
    this.hoverDiamond = this.add.graphics().setDepth(3);
  }

  private getActivePlayerRentedBoothId(): string | null {
    const pInfo = this.callbacks.getPlayerInfo();
    if (pInfo.rentedBoothId && pInfo.rentedUntil && pInfo.rentedUntil > Date.now()) {
      return pInfo.rentedBoothId;
    }
    return null;
  }

  private isPlayerBoothOwner(seatId: string): boolean {
    return this.getActivePlayerRentedBoothId() === seatId;
  }

  private findAvailableDemoSeat(excludeSeatId?: string): SeatDef | undefined {
    const activePlayerBooth = this.getActivePlayerRentedBoothId();
    const takenByOtherDemo = new Set(this.demoActors.map((d) => d.homeSeatId));
    return SEATS.find(
      (s) =>
        s.id !== excludeSeatId &&
        s.id !== activePlayerBooth &&
        this.playerActor?.seatId !== s.id &&
        !takenByOtherDemo.has(s.id)
    );
  }

  private spawnDemoCharacters(): void {
    const activePlayerBooth = this.getActivePlayerRentedBoothId();
    for (const cfg of DEMO_CHARACTERS) {
      let seat = getSeatById(cfg.homeSeatId);
      if (seat && seat.id === activePlayerBooth) {
        seat = this.findAvailableDemoSeat(seat.id);
      }
      if (!seat) continue;
      const pos = gridToIso(seat.seatGridX, seat.seatGridY);
      const actor = this.createActorEntity(
        cfg.id,
        this.callbacks.getLang() === 'ko' ? cfg.nameKo : cfg.nameEn,
        cfg.gender,
        cfg.initialPose,
        seat.seatGridX,
        seat.seatGridY,
        seat.facing,
        seat.id
      );
      actor.worldX = pos.x;
      actor.worldY = pos.y;
      this.applyActorVisuals(actor);

      this.demoActors.push({
        ...actor,
        homeSeatId: seat.id,
        stateTimer: 12 + Math.random() * 14,
        awayGoingToSeat: false,
      });
    }
  }

  private spawnPlayer(): void {
    const pInfo = this.callbacks.getPlayerInfo();
    const activeBoothId = this.getActivePlayerRentedBoothId();
    const rentedSeat = activeBoothId ? getSeatById(activeBoothId) : undefined;
    const prefSeat = pInfo.preferredSeatId ? getSeatById(pInfo.preferredSeatId) : undefined;
    const prefAllowed =
      prefSeat &&
      !this.getSeatOccupant(prefSeat.id) &&
      (prefSeat.kind === 'open' || prefSeat.id === activeBoothId);

    const fallbackOpen = SEATS.find((s) => s.kind === 'open' && !this.getSeatOccupant(s.id));
    const startSeat =
      (rentedSeat && !this.getSeatOccupant(rentedSeat.id) ? rentedSeat : undefined) ??
      (prefAllowed ? prefSeat : undefined) ??
      fallbackOpen ??
      getSeatById('O1')!;
    const pos = gridToIso(startSeat.seatGridX, startSeat.seatGridY);

    this.playerActor = this.createActorEntity(
      'player',
      pInfo.nickname,
      pInfo.gender,
      'seated',
      startSeat.seatGridX,
      startSeat.seatGridY,
      startSeat.facing,
      startSeat.id
    );
    this.playerActor.worldX = pos.x;
    this.playerActor.worldY = pos.y;
    this.applyActorVisuals(this.playerActor);
  }

  private createActorEntity(
    id: string,
    name: string,
    gender: Gender,
    pose: AvatarPose,
    gridX: number,
    gridY: number,
    facing: 'sw' | 'se',
    seatId: string | null
  ): ActorEntity {
    const pos = gridToIso(gridX, gridY);
    const sprite = this.add.sprite(pos.x, pos.y + 4, `avatar_${gender}`);
    sprite.setOrigin(0.5, 0.94);
    sprite.setScale(AVATAR_BASE_SCALE);

    const nameBg = this.add.graphics().setDepth(920);
    const nameText = this.add
      .text(pos.x, pos.y - 94, name, {
        fontFamily: 'SpaceMono, Apple SD Gothic Neo, Malgun Gothic, sans-serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#f7eedc',
      })
      .setOrigin(0.5)
      .setDepth(921);

    const napText = this.add
      .text(pos.x + 14, pos.y - 78, 'zZz', {
        fontFamily: 'SpaceMono, sans-serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#ffcf70',
      })
      .setOrigin(0.5)
      .setDepth(922)
      .setVisible(false);

    return {
      id,
      name,
      gender,
      pose,
      gridX,
      gridY,
      worldX: pos.x,
      worldY: pos.y,
      facing,
      seatId,
      path: [],
      targetSeat: null,
      sprite,
      nameBg,
      nameText,
      napText,
      footstepAccum: 0,
    };
  }

  private applyActorVisuals(actor: ActorEntity): void {
    const flip = actor.facing === 'se';
    actor.sprite.setFlipX(flip);

    if (actor.pose === 'away') {
      actor.sprite.setVisible(false);
      actor.nameBg.setVisible(false);
      actor.nameText.setVisible(false);
      actor.napText.setVisible(false);
      return;
    }

    actor.sprite.setVisible(true);
    actor.nameBg.setVisible(true);
    actor.nameText.setVisible(true);

    if (actor.pose === 'walking') {
      const animKey = actor.gender === 'female' ? 'female_walk' : 'male_walk';
      if (actor.sprite.anims.currentAnim?.key !== animKey || !actor.sprite.anims.isPlaying) {
        actor.sprite.play(animKey);
      }
      actor.napText.setVisible(false);
    } else {
      actor.sprite.stop();
      if (actor.pose === 'seated') {
        actor.sprite.setTexture(`avatar_${actor.gender}_seated`);
        actor.napText.setVisible(false);
      } else if (actor.pose === 'nap') {
        actor.sprite.setTexture(`avatar_${actor.gender}_nap`);
        actor.napText.setVisible(true);
      } else {
        actor.sprite.setTexture(`avatar_${actor.gender}`);
        actor.napText.setVisible(false);
      }
    }

    // Offset slightly inward toward desk when seated/napping
    let seatOffsetX = 0;
    let seatOffsetY = 2;
    if ((actor.pose === 'seated' || actor.pose === 'nap') && actor.seatId) {
      seatOffsetY = -12;
      seatOffsetX = actor.facing === 'se' ? -14 : 14;
    }

    actor.sprite.setPosition(actor.worldX + seatOffsetX, actor.worldY + seatOffsetY);
    const isAtSeat = (actor.pose === 'seated' || actor.pose === 'nap') && Boolean(actor.seatId);
    const depth = (actor.gridX + actor.gridY) * 10 + (isAtSeat ? 4 : 5);
    actor.sprite.setDepth(depth);

    const labelY =
      actor.worldY - (actor.pose === 'nap' ? 86 : actor.pose === 'seated' ? 96 : 98);
    actor.nameText.setText(actor.name);
    actor.nameText.setPosition(actor.worldX + seatOffsetX, labelY);

    const padX = 7;
    const w = Math.max(36, actor.nameText.width + padX * 2);
    const h = 18;
    actor.nameBg.clear();
    actor.nameBg.fillStyle(actor.id === 'player' ? 0x4b3121 : 0x222a38, 0.9);
    actor.nameBg.lineStyle(1.5, actor.id === 'player' ? 0xffcf70 : 0x1b1410, 1);
    actor.nameBg.fillRoundedRect(actor.worldX + seatOffsetX - w / 2, labelY - h / 2, w, h, 5);
    actor.nameBg.strokeRoundedRect(actor.worldX + seatOffsetX - w / 2, labelY - h / 2, w, h, 5);

    if (actor.pose === 'nap') {
      actor.napText.setPosition(actor.worldX + seatOffsetX + 18, labelY + 14);
    }
  }

  private setupCameraAndInput(): void {
    const cam = this.cameras.main;
    this.fitCameraToViewport(true);

    this.scale.on('resize', () => {
      this.fitCameraToViewport(false);
    });

    this.input.on('wheel', (_p: Phaser.Input.Pointer, _go: unknown, _dx: number, dy: number) => {
      const next = Phaser.Math.Clamp(cam.zoom - dy * 0.001, 0.55, 2.2);
      cam.setZoom(next);
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      const p1 = this.input.pointer1;
      const p2 = this.input.pointer2;
      if (p1.isDown && p2.isDown) {
        this.pinchPrevDist = Phaser.Math.Distance.Between(p1.x, p1.y, p2.x, p2.y);
        this.isDragging = false;
        return;
      }

      this.isDragging = true;
      this.dragMovedDist = 0;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartScrollX = cam.scrollX;
      this.camStartScrollY = cam.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const p1 = this.input.pointer1;
      const p2 = this.input.pointer2;
      if (p1.isDown && p2.isDown) {
        const dist = Phaser.Math.Distance.Between(p1.x, p1.y, p2.x, p2.y);
        if (this.pinchPrevDist > 0) {
          const delta = (dist - this.pinchPrevDist) * 0.004;
          cam.setZoom(Phaser.Math.Clamp(cam.zoom + delta, 0.55, 2.2));
        }
        this.pinchPrevDist = dist;
        return;
      }

      if (this.isDragging && pointer.isDown) {
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        this.dragMovedDist = Math.max(this.dragMovedDist, Math.hypot(dx, dy));
        if (this.dragMovedDist > 6) {
          cam.panEffect?.reset?.();
          cam.scrollX = this.camStartScrollX - dx / cam.zoom;
          cam.scrollY = this.camStartScrollY - dy / cam.zoom;
        }
      }

      // Hover tile preview
      const worldPt = cam.getWorldPoint(pointer.x, pointer.y);
      const g = isoToGrid(worldPt.x, worldPt.y);
      this.drawHoverTile(g.gx, g.gy);
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      this.pinchPrevDist = 0;
      const wasTap = this.isDragging && this.dragMovedDist <= 8;
      this.isDragging = false;

      if (!wasTap) return;
      if (!this.callbacks.canInteractWorld()) return;
      // If pointer was over an interactive seat/desk/note, its own handler runs
      if (currentlyOver && currentlyOver.length > 0) return;

      const worldPt = cam.getWorldPoint(pointer.x, pointer.y);
      const { gx, gy } = isoToGrid(worldPt.x, worldPt.y);
      this.handleFloorClick(gx, gy);
    });
  }

  private drawHoverTile(gx: number, gy: number): void {
    this.hoverDiamond.clear();
    if (!this.pathfinder.isFloorWalkable(gx, gy)) return;
    const c = gridToIso(gx, gy);
    this.hoverDiamond.lineStyle(1.5, 0xffcf70, 0.45);
    this.hoverDiamond.fillStyle(0xffcf70, 0.12);
    this.hoverDiamond.beginPath();
    this.hoverDiamond.moveTo(c.x, c.y - TILE_H * 0.5);
    this.hoverDiamond.lineTo(c.x + TILE_W * 0.5, c.y);
    this.hoverDiamond.lineTo(c.x, c.y + TILE_H * 0.5);
    this.hoverDiamond.lineTo(c.x - TILE_W * 0.5, c.y);
    this.hoverDiamond.closePath();
    this.hoverDiamond.fillPath();
    this.hoverDiamond.strokePath();
  }

  private fitCameraToViewport(resetPosition: boolean): void {
    const cam = this.cameras.main;
    const w = this.scale.width;
    const h = this.scale.height;
    const roomW = GRID_SIZE * TILE_W;
    const roomH = GRID_SIZE * TILE_H + 140;
    const fit = Math.min(w / roomW, h / roomH) * 1.18;
    this.defaultZoom = Phaser.Math.Clamp(fit, 0.65, 1.45);
    if (resetPosition) {
      cam.setZoom(this.defaultZoom);
      cam.centerOn(this.roomCenterX, this.roomCenterY);
    }
  }

  public zoomBy(delta: number): void {
    const cam = this.cameras.main;
    cam.setZoom(Phaser.Math.Clamp(cam.zoom + delta, 0.55, 2.2));
  }

  public resetCamera(): void {
    const cam = this.cameras.main;
    cam.panEffect?.reset?.();
    this.fitCameraToViewport(true);
    cam.centerOn(this.roomCenterX, this.roomCenterY);
  }

  public focusOnSeat(seatId: string): void {
    const seat = getSeatById(seatId);
    if (!seat) return;
    const pos = gridToIso(seat.deskGridX, seat.deskGridY);
    this.cameras.main.pan(pos.x, pos.y - 20, 320, 'Sine.easeOut');
  }

  private handleFloorClick(gx: number, gy: number): void {
    // Check if user tapped a seat tile directly
    const seatAtTile = SEATS.find((s) => s.seatGridX === gx && s.seatGridY === gy);
    if (seatAtTile) {
      this.handleSeatOrBoothClick(seatAtTile);
      return;
    }

    if (!this.pathfinder.isFloorWalkable(gx, gy)) return;

    const path = this.pathfinder.findPath(
      { gx: Math.round(this.playerActor.gridX), gy: Math.round(this.playerActor.gridY) },
      { gx, gy },
      true,
      false
    );
    if (path.length === 0) return;

    this.playerActor.seatId = null;
    this.playerActor.targetSeat = null;
    this.playerActor.path = path;
    this.playerActor.pose = 'walking';
    this.drawPathDots(path);
    this.applyActorVisuals(this.playerActor);
    this.callbacks.onFloorWalkStarted();
    this.refreshSeatVisuals();
  }

  private handleSeatOrBoothClick(seat: SeatDef): void {
    const occupant = this.getSeatOccupant(seat.id);

    if (seat.kind === 'booth') {
      if (occupant && occupant.id !== 'player') {
        this.callbacks.onPrivateBoothBlocked?.(seat, 'occupied');
        return;
      }
      if (!this.isPlayerBoothOwner(seat.id)) {
        const hasOwnBooth = Boolean(this.getActivePlayerRentedBoothId());
        this.callbacks.onPrivateBoothBlocked?.(
          seat,
          hasOwnBooth ? 'already_rented_other' : 'unrented'
        );
        return;
      }
      // Player has an active rental on this booth -> can leave and return anytime!
      this.walkPlayerToSeat(seat);
      this.callbacks.onSeatTapped(seat);
      return;
    }

    // Shared open desks remain free for anyone to sit in
    if (occupant && occupant.id !== 'player') {
      this.callbacks.onSeatOccupiedTap(seat);
      return;
    }

    this.walkPlayerToSeat(seat);
    this.callbacks.onSeatTapped(seat);
  }

  public walkPlayerToSeat(seat: SeatDef): void {
    // Defense-in-depth guard: never sit in another user's seat or an unrented private booth
    const occ = this.getSeatOccupant(seat.id);
    if (occ && occ.id !== 'player') {
      return;
    }
    if (seat.kind === 'booth' && !this.isPlayerBoothOwner(seat.id)) {
      return;
    }

    const startX = Math.round(this.playerActor.gridX);
    const startY = Math.round(this.playerActor.gridY);

    // Already at this seat
    if (startX === seat.seatGridX && startY === seat.seatGridY && this.playerActor.pose !== 'walking') {
      this.playerActor.seatId = seat.id;
      this.playerActor.facing = seat.facing;
      this.playerActor.pose = 'seated';
      this.playerActor.targetSeat = null;
      this.playerActor.path = [];
      this.clearPathDots();
      this.applyActorVisuals(this.playerActor);
      this.refreshSeatVisuals();
      this.callbacks.onPlayerArrivedAtSeat(seat);
      return;
    }

    const path = this.pathfinder.findPath(
      { gx: startX, gy: startY },
      { gx: seat.seatGridX, gy: seat.seatGridY },
      true,
      true
    );

    if (path.length === 0) {
      // Fallback: snap if adjacent/blocked edge
      const pos = gridToIso(seat.seatGridX, seat.seatGridY);
      this.playerActor.gridX = seat.seatGridX;
      this.playerActor.gridY = seat.seatGridY;
      this.playerActor.worldX = pos.x;
      this.playerActor.worldY = pos.y;
      this.playerActor.seatId = seat.id;
      this.playerActor.facing = seat.facing;
      this.playerActor.pose = 'seated';
      this.applyActorVisuals(this.playerActor);
      this.refreshSeatVisuals();
      this.callbacks.onPlayerArrivedAtSeat(seat);
      return;
    }

    if (this.playerActor.seatId && this.playerActor.seatId !== seat.id) {
      this.callbacks.onFloorWalkStarted();
    }

    this.playerActor.seatId = null;
    this.playerActor.targetSeat = seat;
    this.playerActor.path = path;
    this.playerActor.pose = 'walking';
    this.drawPathDots(path);
    this.applyActorVisuals(this.playerActor);
    this.refreshSeatVisuals();
  }

  public setPlayerPose(pose: AvatarPose, seatId: string | null): void {
    this.playerActor.pose = pose;
    this.playerActor.seatId = seatId;
    if (seatId) {
      const seat = getSeatById(seatId);
      if (seat) {
        const pos = gridToIso(seat.seatGridX, seat.seatGridY);
        this.playerActor.gridX = seat.seatGridX;
        this.playerActor.gridY = seat.seatGridY;
        this.playerActor.worldX = pos.x;
        this.playerActor.worldY = pos.y;
        this.playerActor.facing = seat.facing;
      }
    }
    this.playerActor.path = [];
    this.playerActor.targetSeat = null;
    this.clearPathDots();
    this.applyActorVisuals(this.playerActor);
    this.refreshSeatVisuals();
  }

  public syncPlayerProfile(nickname: string, gender: Gender): void {
    if (!this.playerActor) return;
    this.playerActor.name = nickname;
    this.playerActor.gender = gender;
    this.applyActorVisuals(this.playerActor);
  }

  public syncLanguage(): void {
    const lang = this.callbacks.getLang();
    for (const demo of this.demoActors) {
      const cfg = DEMO_CHARACTERS.find((c) => c.id === demo.id);
      if (cfg) {
        demo.name = lang === 'ko' ? cfg.nameKo : cfg.nameEn;
        this.applyActorVisuals(demo);
      }
    }
    this.refreshSeatVisuals();
  }

  public evictDemoFromSeat(seatId: string): void {
    for (const demo of this.demoActors) {
      if (demo.homeSeatId === seatId) {
        const fallback = this.findAvailableDemoSeat(seatId);
        if (fallback) {
          demo.homeSeatId = fallback.id;
          if (demo.seatId === seatId) {
            const pos = gridToIso(fallback.seatGridX, fallback.seatGridY);
            demo.seatId = fallback.id;
            demo.gridX = fallback.seatGridX;
            demo.gridY = fallback.seatGridY;
            demo.worldX = pos.x;
            demo.worldY = pos.y;
            demo.facing = fallback.facing;
            demo.path = [];
            demo.targetSeat = null;
            this.applyActorVisuals(demo);
          }
        }
      }
    }
    this.refreshSeatVisuals();
  }

  public getPlayerState(): { pose: AvatarPose; gridX: number; gridY: number; seatId: string | null } {
    if (!this.playerActor) {
      return { pose: 'seated', gridX: 6, gridY: 6, seatId: 'O1' };
    }
    return {
      pose: this.playerActor.pose,
      gridX: Number(this.playerActor.gridX.toFixed(2)),
      gridY: Number(this.playerActor.gridY.toFixed(2)),
      seatId: this.playerActor.seatId,
    };
  }

  public getDemoSummary(): Array<{ id: string; name: string; pose: AvatarPose; seatId: string }> {
    return this.demoActors.map((d) => ({
      id: d.id,
      name: d.name,
      pose: d.pose,
      seatId: d.homeSeatId,
    }));
  }

  public getSeatOccupant(seatId: string): { id: string; name: string; pose: AvatarPose } | null {
    if (this.playerActor && this.playerActor.seatId === seatId) {
      return { id: 'player', name: this.playerActor.name, pose: this.playerActor.pose };
    }
    const demo = this.demoActors.find((d) => d.homeSeatId === seatId);
    if (demo) {
      return { id: demo.id, name: demo.name, pose: demo.pose };
    }
    return null;
  }

  public refreshSeatVisuals(): void {
    const lang = this.callbacks.getLang();
    const strings = t(lang);
    const notesBySeat = this.callbacks.getNotesBySeat();
    const activeOwnedBooth = this.getActivePlayerRentedBoothId();

    for (const [seatId, vis] of this.seatVisuals.entries()) {
      const notes = notesBySeat[seatId] ?? [];
      vis.noteCluster.setVisible(notes.length > 0);

      // Show "자리 비움" / "Away" if occupant is away
      const occ = this.getSeatOccupant(seatId);
      const isAway = Boolean(occ && occ.pose === 'away');
      vis.awayTagBg.clear();
      vis.awayTagText.setVisible(isAway);
      if (isAway) {
        vis.awayTagText.setText(strings.away);
        const seatPos = gridToIso(vis.seat.seatGridX, vis.seat.seatGridY);
        const w = vis.awayTagText.width + 14;
        const h = 20;
        const tx = seatPos.x;
        const ty = seatPos.y - 48;
        vis.awayTagText.setPosition(tx, ty);
        vis.awayTagBg.fillStyle(0x1f1712, 0.92);
        vis.awayTagBg.lineStyle(1.5, 0xffcf70, 0.9);
        vis.awayTagBg.fillRoundedRect(tx - w / 2, ty - h / 2, w, h, 5);
        vis.awayTagBg.strokeRoundedRect(tx - w / 2, ty - h / 2, w, h, 5);
      }

      // Highlight player's actively rented booth
      vis.ownerRing.clear();
      if (activeOwnedBooth === seatId) {
        const c = gridToIso(vis.seat.seatGridX, vis.seat.seatGridY);
        vis.ownerRing.lineStyle(2, 0xffcf70, 0.85);
        vis.ownerRing.beginPath();
        vis.ownerRing.moveTo(c.x, c.y - TILE_H * 0.45);
        vis.ownerRing.lineTo(c.x + TILE_W * 0.45, c.y);
        vis.ownerRing.lineTo(c.x, c.y + TILE_H * 0.45);
        vis.ownerRing.lineTo(c.x - TILE_W * 0.45, c.y);
        vis.ownerRing.closePath();
        vis.ownerRing.strokePath();
      }
    }
  }

  private drawPathDots(path: GridPoint[]): void {
    this.clearPathDots();
    for (const pt of path) {
      const c = gridToIso(pt.gx, pt.gy);
      const g = this.add.graphics().setDepth(4);
      g.fillStyle(0xffcf70, 0.65);
      g.fillCircle(c.x, c.y, 3.5);
      this.pathDots.push(g);
    }
  }

  private clearPathDots(): void {
    for (const d of this.pathDots) d.destroy();
    this.pathDots = [];
  }

  public update(_time: number, delta: number): void {
    this.stepSimulation(delta / 1000);
  }

  public stepSimulation(dtSec: number): void {
    if (dtSec <= 0) return;

    // Step player walking
    this.stepActorWalk(this.playerActor, dtSec, true);

    // Step demo characters
    for (const demo of this.demoActors) {
      if (demo.pose === 'walking') {
        this.stepActorWalk(demo, dtSec, false);
        continue;
      }

      demo.stateTimer -= dtSec;
      if (demo.stateTimer <= 0) {
        this.advanceDemoBehavior(demo);
      }
    }
  }

  private stepActorWalk(actor: ActorEntity, dtSec: number, isPlayer: boolean): void {
    if (actor.pose !== 'walking' || actor.path.length === 0) return;

    const nextTile = actor.path[0];
    const targetIso = gridToIso(nextTile.gx, nextTile.gy);
    const dx = targetIso.x - actor.worldX;
    const dy = targetIso.y - actor.worldY;
    const dist = Math.hypot(dx, dy);
    const speedPx = 115;
    const step = speedPx * dtSec;

    if (Math.abs(dx) > 1) {
      actor.facing = dx > 0 ? 'se' : 'sw';
    }

    if (isPlayer) {
      actor.footstepAccum += dtSec;
      if (actor.footstepAccum >= 0.36) {
        actor.footstepAccum = 0;
        this.callbacks.onFootstep();
      }
    }

    if (dist <= step) {
      actor.worldX = targetIso.x;
      actor.worldY = targetIso.y;
      actor.gridX = nextTile.gx;
      actor.gridY = nextTile.gy;
      actor.path.shift();
      if (isPlayer && this.pathDots.length > 0) {
        const dot = this.pathDots.shift();
        dot?.destroy();
      }

      if (actor.path.length === 0) {
        if (actor.targetSeat) {
          const seat = actor.targetSeat;
          actor.targetSeat = null;
          actor.seatId = seat.id;
          actor.facing = seat.facing;
          actor.pose = 'seated';
          this.applyActorVisuals(actor);
          if (isPlayer) {
            this.clearPathDots();
            this.refreshSeatVisuals();
            this.callbacks.onPlayerArrivedAtSeat(seat);
          }
        } else if (!isPlayer && (actor as DemoRuntime).awayGoingToSeat === false) {
          // Demo reached door/cooler -> transition to away
          actor.pose = 'away';
          this.applyActorVisuals(actor);
          this.refreshSeatVisuals();
        } else {
          actor.pose = 'standing';
          this.applyActorVisuals(actor);
          if (isPlayer) this.clearPathDots();
        }
        return;
      }
    } else {
      actor.worldX += (dx / dist) * step;
      actor.worldY += (dy / dist) * step;
      const g = isoToGrid(actor.worldX, actor.worldY);
      actor.gridX = g.gx;
      actor.gridY = g.gy;
    }

    this.applyActorVisuals(actor);
  }

  private advanceDemoBehavior(demo: DemoRuntime): void {
    const homeSeat = getSeatById(demo.homeSeatId);
    if (!homeSeat) return;

    if (demo.pose === 'seated') {
      const roll = Math.random();
      if (roll < 0.45) {
        demo.pose = 'nap';
        demo.stateTimer = 16 + Math.random() * 14;
        this.applyActorVisuals(demo);
      } else {
        // Walk toward water cooler/door then mark away
        const path = this.pathfinder.findPath(
          { gx: Math.round(demo.gridX), gy: Math.round(demo.gridY) },
          { gx: 11, gy: 4 },
          true,
          false
        );
        if (path.length > 0) {
          demo.awayGoingToSeat = false;
          demo.path = path;
          demo.targetSeat = null;
          demo.pose = 'walking';
          demo.stateTimer = 14 + Math.random() * 12;
          this.applyActorVisuals(demo);
        } else {
          demo.pose = 'away';
          demo.stateTimer = 14 + Math.random() * 12;
          this.applyActorVisuals(demo);
          this.refreshSeatVisuals();
        }
      }
    } else if (demo.pose === 'nap') {
      demo.pose = 'seated';
      demo.stateTimer = 22 + Math.random() * 18;
      this.applyActorVisuals(demo);
    } else if (demo.pose === 'away') {
      // Never return to a seat/booth currently rented or occupied by the player
      let targetSeat = homeSeat;
      if (this.isPlayerBoothOwner(targetSeat.id) || this.playerActor?.seatId === targetSeat.id) {
        const fallback = this.findAvailableDemoSeat(targetSeat.id);
        if (!fallback) {
          demo.stateTimer = 10;
          return;
        }
        demo.homeSeatId = fallback.id;
        targetSeat = fallback;
      }

      // Reappear near aisle and walk back to home seat
      const entry = gridToIso(11, 4);
      demo.gridX = 11;
      demo.gridY = 4;
      demo.worldX = entry.x;
      demo.worldY = entry.y;
      const path = this.pathfinder.findPath(
        { gx: 11, gy: 4 },
        { gx: targetSeat.seatGridX, gy: targetSeat.seatGridY },
        true,
        true
      );
      if (path.length > 0) {
        demo.awayGoingToSeat = true;
        demo.targetSeat = targetSeat;
        demo.path = path;
        demo.pose = 'walking';
      } else {
        const pos = gridToIso(targetSeat.seatGridX, targetSeat.seatGridY);
        demo.gridX = targetSeat.seatGridX;
        demo.gridY = targetSeat.seatGridY;
        demo.worldX = pos.x;
        demo.worldY = pos.y;
        demo.seatId = targetSeat.id;
        demo.pose = 'seated';
      }
      demo.stateTimer = 24 + Math.random() * 18;
      this.applyActorVisuals(demo);
      this.refreshSeatVisuals();
    }
  }
}
