export const lanes = [
  {
    id: "RZ-1042", from: "Mumbai", to: "Pune", via: "Lonavala",
    distance: 150, tonnes: 12, status: "In transit",
    plate: "MH 04 AB 2841", driver: "Ravi Patil", odometer: "58,240",
    spare: { plate: "MH 12 TR 4075", driver: "Meera Shah", odometer: "27,180" },
    path: "M78 70 L112 70 Q127 70 141 84 L161 104 Q171 114 187 114 H218 Q230 114 241 125 L254 138 Q266 150 280 150 H331 Q343 150 352 161 L373 187 Q384 200 397 200 H438",
    progress: 52, marker: [268, 147],
  },
  {
    id: "RZ-1043", from: "Delhi", to: "Jaipur", via: "Neemrana",
    distance: 280, tonnes: 9, status: "Loading",
    plate: "DL 01 GC 6328", driver: "Aman Singh", odometer: "36,490",
    spare: { plate: "DL 01 GC 6319", driver: "Rohan Kumar", odometer: "45,740" },
    path: "M78 70 L112 94 Q122 102 138 102 H205 Q223 102 232 118 L259 166 Q273 190 295 190 H366 Q388 190 402 200 H438",
    progress: 0, marker: [78, 70],
  },
  {
    id: "RZ-1044", from: "Chennai", to: "Bengaluru", via: "Vellore",
    distance: 345, tonnes: 10, status: "POD pending",
    plate: "TN 09 BX 5826", driver: "Arun Kumar", odometer: "42,860",
    spare: { plate: "TN 09 BX 5831", driver: "Kiran Raj", odometer: "31,720" },
    path: "M78 70 H137 Q150 70 160 82 L220 154 Q228 162 239 162 H297 Q310 162 321 173 L336 188 Q348 200 362 200 H438",
    progress: 100, marker: [438, 200],
  },
] as const;

export type Lane = (typeof lanes)[number];

export function initialPlans() {
  return lanes.map(() => ({
    useSpare: false,
    refrigerated: false,
    pickup: "Gate 1",
    load: "Full",
    saved: false,
  }));
}

export type Plan = ReturnType<typeof initialPlans>[number];

export function assignment(lane: Lane, plan: Plan) {
  return plan.useSpare ? lane.spare : lane;
}
