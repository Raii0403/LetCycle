// Level pengguna dari total poin setoran. ARRAY OF OBJECT, urut dari poin terkecil.
export const levels = [
  { name: "Pemula", minPoints: 0 },
  { name: "Peduli", minPoints: 100 },
  { name: "Pejuang", minPoints: 500 },
  { name: "Pahlawan", minPoints: 1500 },
];

// Nomor urut level (0-3): level tertinggi yang syarat poinnya sudah terpenuhi.
export function getLevelIndex(points: number): number {
  let index = 0;
  for (let i = 0; i < levels.length; i++) {
    if (points >= levels[i].minPoints) index = i;
  }
  return index;
}
