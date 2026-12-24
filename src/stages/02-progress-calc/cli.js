import { calcProgress } from "./calcProgress.js";

console.log(calcProgress(5, 14)); // 35.7%
console.log(calcProgress(0, 0)); // 계산 불가
console.log(calcProgress(14, 14)); // 100.0%
