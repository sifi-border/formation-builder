import type { Formation, FormationSlot, Player } from '../types';

const GK: FormationSlot = { role: 'GK', x: 50, y: 92 };

function row(role: FormationSlot['role'], y: number, xs: number[]): FormationSlot[] {
  return xs.map((x) => ({ role, x, y }));
}

export const FORMATIONS: Formation[] = [
  {
    id: '4-4-2',
    label: '4-4-2',
    slots: [
      GK,
      ...row('DF', 72, [12, 38, 62, 88]),
      ...row('MF', 45, [12, 38, 62, 88]),
      ...row('FW', 15, [35, 65]),
    ],
  },
  {
    id: '4-3-3',
    label: '4-3-3',
    slots: [
      GK,
      ...row('DF', 72, [12, 38, 62, 88]),
      ...row('MF', 45, [25, 50, 75]),
      ...row('FW', 15, [15, 50, 85]),
    ],
  },
  {
    id: '3-5-2',
    label: '3-5-2',
    slots: [
      GK,
      ...row('DF', 75, [20, 50, 80]),
      ...row('MF', 45, [10, 30, 50, 70, 90]),
      ...row('FW', 15, [35, 65]),
    ],
  },
  {
    id: '4-2-3-1',
    label: '4-2-3-1',
    slots: [
      GK,
      ...row('DF', 75, [12, 38, 62, 88]),
      ...row('MF', 55, [32, 68]),
      ...row('MF', 32, [15, 50, 85]),
      ...row('FW', 12, [50]),
    ],
  },
];

// Sanity check: every formation must have exactly 11 slots.
FORMATIONS.forEach((f) => {
  if (f.slots.length !== 11) {
    throw new Error(`Formation ${f.id} has ${f.slots.length} slots, expected 11`);
  }
});

export function playersFromFormation(formation: Formation): Player[] {
  return formation.slots.map((slot, index) => ({
    id: crypto.randomUUID(),
    number: index + 1,
    name: `Player ${index + 1}`,
    role: slot.role,
    x: slot.x,
    y: slot.y,
  }));
}
