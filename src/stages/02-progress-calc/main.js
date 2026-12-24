import { calcProgress } from "./calcProgress.js";

export function start(document) {
  const done = document.querySelector("#done");
  const total = document.querySelector("#total");
  const result = document.querySelector("#result");

  function update() {
    result.textContent = calcProgress(done.valueAsNumber, total.valueAsNumber);
  }

  done.addEventListener("input", update);
  total.addEventListener("input", update);
  update();
}
