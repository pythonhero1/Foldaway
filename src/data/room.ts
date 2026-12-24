export type Table = { id: number; seats: number; place: string; x: number; z: number };
export const tables: Table[] = [
  { id: 1, seats: 2, place: "by the window", x: -3.15, z: 0.95 }, { id: 2, seats: 4, place: "under the pictures", x: -1.95, z: 0.1 }, { id: 3, seats: 2, place: "near the piano", x: -0.85, z: 0.72 }, { id: 4, seats: 6, place: "the long one", x: -2.0, z: 1.85 },
  { id: 5, seats: 2, place: "in the corner", x: 0.85, z: 0.72 }, { id: 6, seats: 4, place: "by the bar", x: 1.95, z: 0.1 }, { id: 7, seats: 4, place: "by the door", x: 3.15, z: 0.95 }, { id: 8, seats: 6, place: "in the middle of everything", x: 2.0, z: 1.85 },
];
