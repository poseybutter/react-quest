import { getRemainingTitles, sections } from "./solution.js";

const ok = await getRemainingTitles();
console.log("성공:", ok.join(", "));
console.log("실패:", await getRemainingTitles(true));
console.log("원본 유지:", `${sections.length}개 중 ${sections.filter((s) => s.completed).length}개 완료`);
