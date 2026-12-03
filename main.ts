import { mkdirSync, writeFileSync } from "node:fs";

const plan = `7-Day Desk-Break Plan - 5 minutes a day, no equipment.
Day 1, 10:30 - Neck and shoulders: chin tucks 5x5 sec, shoulder rolls 10 each way, ear-to-shoulder stretch 20 sec each side.
Day 2, 11:00 - Eye rest: 20-20-20 rule - look 20 feet away for 20 sec, palm your eyes 30 sec, slow blinks 10x.
Day 3, 14:00 - Posture reset: sit tall, squeeze shoulder blades 5x5 sec, seated twist 20 sec each side, chest opener 20 sec.
Day 4, 10:30 - Lower back: seated knee lifts 8 each side, ankle circles 10 each way, seated arch-and-round 5x slow.
Day 5, 15:00 - Hands and wrists: wrist circles 10 each way, finger spreads 10x, prayer stretch 15 sec, shake hands 10 sec.
Day 6, 11:00 - Breathing reset: box breathing 4-4-4-4 for 4 rounds, shoulders down, slow small neck circles 5 each way.
Day 7, 14:00 - Full reset: repeat Day 1 moves, then 1 min slow breathing, eyes closed, jaw unclenched, shoulders dropped.
Stop any move that hurts; keep everything gentle.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
