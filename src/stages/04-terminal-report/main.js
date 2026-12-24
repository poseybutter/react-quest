import { calcProgress } from "./progress.js";

const teams = [
  { name: "예시 팀 A", done: 5, total: 14 },
  { name: "예시 팀 B", done: 9, total: 14 },
];

console.log("=== 수강 진도 현황 ===");
for (const team of teams) {
  console.log(`${team.name}: ${calcProgress(team.done, team.total)} (${team.done}/${team.total})`);
}
