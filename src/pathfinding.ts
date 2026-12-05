import * as PF from 'pathfinding';
import { FLOOR_DECORS, GRID_SIZE, SEATS } from './roomData';

export interface GridPoint {
  gx: number;
  gy: number;
}

export class RoomPathfinder {
  private baseWalkable: number[][];
  private finder: PF.AStarFinder;

  constructor() {
    // 0 = walkable, 1 = blocked
    this.baseWalkable = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      const row: number[] = [];
      for (let x = 0; x < GRID_SIZE; x++) {
        // Outer rim (0 or GRID_SIZE-1) is wall/boundary
        const inRoom = x >= 1 && x <= GRID_SIZE - 2 && y >= 1 && y <= GRID_SIZE - 2;
        row.push(inRoom ? 0 : 1);
      }
      this.baseWalkable.push(row);
    }

    // Block desk tiles and seat tiles by default
    for (const seat of SEATS) {
      this.baseWalkable[seat.deskGridY][seat.deskGridX] = 1;
      this.baseWalkable[seat.seatGridY][seat.seatGridX] = 1;
    }

    // Block decor tiles
    for (const d of FLOOR_DECORS) {
      this.baseWalkable[d.gridY][d.gridX] = 1;
    }

    this.finder = new PF.AStarFinder({
      allowDiagonal: false,
      dontCrossCorners: true,
    });
  }

  public isFloorWalkable(gx: number, gy: number): boolean {
    if (gx < 1 || gx > GRID_SIZE - 2 || gy < 1 || gy > GRID_SIZE - 2) return false;
    return this.baseWalkable[gy][gx] === 0;
  }

  public findPath(
    start: GridPoint,
    goal: GridPoint,
    allowStartSeat = true,
    allowGoalSeat = true
  ): GridPoint[] {
    if (
      start.gx < 0 ||
      start.gx >= GRID_SIZE ||
      start.gy < 0 ||
      start.gy >= GRID_SIZE ||
      goal.gx < 0 ||
      goal.gx >= GRID_SIZE ||
      goal.gy < 0 ||
      goal.gy >= GRID_SIZE
    ) {
      return [];
    }

    const matrix = this.baseWalkable.map((r) => [...r]);
    if (allowStartSeat) {
      matrix[start.gy][start.gx] = 0;
    }
    if (allowGoalSeat) {
      matrix[goal.gy][goal.gx] = 0;
    }

    const grid = new PF.Grid(matrix);
    const rawPath = this.finder.findPath(start.gx, start.gy, goal.gx, goal.gy, grid);
    if (!rawPath || rawPath.length <= 1) return [];

    return rawPath.slice(1).map(([gx, gy]) => ({ gx, gy }));
  }
}
