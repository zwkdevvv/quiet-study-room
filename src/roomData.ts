import { DemoCharacterConfig, SeatDef } from './types';

export const GRID_SIZE = 14;
export const TILE_W = 96;
export const TILE_H = 48;

export const RENTAL_TIERS: Array<{ hours: 1 | 3 | 12 | 24; price: number }> = [
  { hours: 1, price: 10 },
  { hours: 3, price: 25 },
  { hours: 12, price: 40 },
  { hours: 24, price: 60 },
];

export const SEATS: SeatDef[] = [
  // 5 Private Booths along back-right wall (facing south-west)
  { id: 'B1', kind: 'booth', labelKo: '개인 부스 1', labelEn: 'Booth 1', deskGridX: 3, deskGridY: 1, seatGridX: 3, seatGridY: 2, facing: 'sw' },
  { id: 'B2', kind: 'booth', labelKo: '개인 부스 2', labelEn: 'Booth 2', deskGridX: 5, deskGridY: 1, seatGridX: 5, seatGridY: 2, facing: 'sw' },
  { id: 'B3', kind: 'booth', labelKo: '개인 부스 3', labelEn: 'Booth 3', deskGridX: 7, deskGridY: 1, seatGridX: 7, seatGridY: 2, facing: 'sw' },
  { id: 'B4', kind: 'booth', labelKo: '개인 부스 4', labelEn: 'Booth 4', deskGridX: 9, deskGridY: 1, seatGridX: 9, seatGridY: 2, facing: 'sw' },
  { id: 'B5', kind: 'booth', labelKo: '개인 부스 5', labelEn: 'Booth 5', deskGridX: 11, deskGridY: 1, seatGridX: 11, seatGridY: 2, facing: 'sw' },

  // 5 Private Booths along back-left wall (facing south-east)
  { id: 'B6', kind: 'booth', labelKo: '개인 부스 6', labelEn: 'Booth 6', deskGridX: 1, deskGridY: 3, seatGridX: 2, seatGridY: 3, facing: 'se' },
  { id: 'B7', kind: 'booth', labelKo: '개인 부스 7', labelEn: 'Booth 7', deskGridX: 1, deskGridY: 5, seatGridX: 2, seatGridY: 5, facing: 'se' },
  { id: 'B8', kind: 'booth', labelKo: '개인 부스 8', labelEn: 'Booth 8', deskGridX: 1, deskGridY: 7, seatGridX: 2, seatGridY: 7, facing: 'se' },
  { id: 'B9', kind: 'booth', labelKo: '개인 부스 9', labelEn: 'Booth 9', deskGridX: 1, deskGridY: 9, seatGridX: 2, seatGridY: 9, facing: 'se' },
  { id: 'B10', kind: 'booth', labelKo: '개인 부스 10', labelEn: 'Booth 10', deskGridX: 1, deskGridY: 11, seatGridX: 2, seatGridY: 11, facing: 'se' },

  // 6 Shared Open Desks in the center of the room
  { id: 'O1', kind: 'open', labelKo: '자유석 A1', labelEn: 'Open Desk A1', deskGridX: 6, deskGridY: 5, seatGridX: 6, seatGridY: 6, facing: 'sw' },
  { id: 'O2', kind: 'open', labelKo: '자유석 A2', labelEn: 'Open Desk A2', deskGridX: 8, deskGridY: 5, seatGridX: 8, seatGridY: 6, facing: 'sw' },
  { id: 'O3', kind: 'open', labelKo: '자유석 A3', labelEn: 'Open Desk A3', deskGridX: 10, deskGridY: 5, seatGridX: 10, seatGridY: 6, facing: 'sw' },
  { id: 'O4', kind: 'open', labelKo: '자유석 B1', labelEn: 'Open Desk B1', deskGridX: 6, deskGridY: 9, seatGridX: 6, seatGridY: 10, facing: 'sw' },
  { id: 'O5', kind: 'open', labelKo: '자유석 B2', labelEn: 'Open Desk B2', deskGridX: 8, deskGridY: 9, seatGridX: 8, seatGridY: 10, facing: 'sw' },
  { id: 'O6', kind: 'open', labelKo: '자유석 B3', labelEn: 'Open Desk B3', deskGridX: 10, deskGridY: 9, seatGridX: 10, seatGridY: 10, facing: 'sw' },
];

export interface DecorItem {
  id: string;
  key: 'water_cooler' | 'potted_plant';
  gridX: number;
  gridY: number;
  scale: number;
  flipX?: boolean;
}

export const FLOOR_DECORS: DecorItem[] = [
  { id: 'plant_corner', key: 'potted_plant', gridX: 1, gridY: 1, scale: 0.36 },
  { id: 'water_cooler', key: 'water_cooler', gridX: 12, gridY: 3, scale: 0.42, flipX: true },
  { id: 'plant_right', key: 'potted_plant', gridX: 12, gridY: 11, scale: 0.36 },
  { id: 'plant_bottom', key: 'potted_plant', gridX: 4, gridY: 12, scale: 0.34 },
];

export const DEMO_CHARACTERS: DemoCharacterConfig[] = [
  {
    id: 'demo_jiwoo',
    nameKo: '지우',
    nameEn: 'Jiwoo',
    gender: 'female',
    homeSeatId: 'B2',
    initialPose: 'seated',
    initialNotes: [
      {
        authorKo: '지우',
        authorEn: 'Jiwoo',
        textKo: '오늘도 30분씩 천천히 화이팅!',
        textEn: 'Taking it slow, 30 mins at a time!',
        color: '#fff19c',
      },
      {
        authorKo: '익명',
        authorEn: 'Anon',
        textKo: '따뜻한 물 마시고 공부하세요 :)',
        textEn: 'Stay hydrated while studying :)',
        color: '#c8f0d4',
      },
    ],
  },
  {
    id: 'demo_hyunwoo',
    nameKo: '현우',
    nameEn: 'Hyunwoo',
    gender: 'male',
    homeSeatId: 'B4',
    initialPose: 'seated',
    initialNotes: [
      {
        authorKo: '현우',
        authorEn: 'Hyunwoo',
        textKo: '자격증 시험 D-14, 조용히 집중!',
        textEn: 'Exam in 14 days. Quiet focus!',
        color: '#cde8ff',
      },
    ],
  },
  {
    id: 'demo_seoyeon',
    nameKo: '서연',
    nameEn: 'Seoyeon',
    gender: 'female',
    homeSeatId: 'O2',
    initialPose: 'nap',
    initialNotes: [
      {
        authorKo: '서연',
        authorEn: 'Seoyeon',
        textKo: '잠깐 눈 붙이고 다시 시작할게요~',
        textEn: 'Quick power nap, back soon~',
        color: '#ffd1c7',
      },
    ],
  },
];

export function gridToIso(gx: number, gy: number): { x: number; y: number } {
  return {
    x: (gx - gy) * (TILE_W * 0.5),
    y: (gx + gy) * (TILE_H * 0.5),
  };
}

export function isoToGrid(wx: number, wy: number): { gx: number; gy: number } {
  const halfW = TILE_W * 0.5;
  const halfH = TILE_H * 0.5;
  const gx = (wx / halfW + wy / halfH) * 0.5;
  const gy = (wy / halfH - wx / halfW) * 0.5;
  return { gx: Math.round(gx), gy: Math.round(gy) };
}

export function getSeatById(id: string | null | undefined): SeatDef | undefined {
  if (!id) return undefined;
  return SEATS.find((s) => s.id === id);
}
