const requestPanel = document.querySelector("[data-request-panel]");
const draft = requestPanel.querySelector("[data-draft]");
const copy = requestPanel.querySelector("[data-draft-copy]");
const drafts = {
  detail: "Здравствуйте! Хочу узнать стоимость детейлинга. Автомобиль: ____. Нужны работы: ____.",
  tires: "Здравствуйте! Хочу узнать стоимость шиномонтажа. Автомобиль: ____. Размер и количество колёс: ____."
};

function showDraft() {
  const service = requestPanel.querySelector("input:checked").value;
  draft.textContent = drafts[service];
  copy.textContent = "Скопировать текст";
}

requestPanel.addEventListener("change", showDraft);
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(draft.textContent);
    copy.textContent = "Текст скопирован";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(draft);
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = "Текст выделен";
  }
});
showDraft();
