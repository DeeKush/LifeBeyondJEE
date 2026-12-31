export function initStudyPlan(root: HTMLElement) {
  const options = root.querySelector<HTMLElement>(".study-options")!;
  const buttons = options.querySelectorAll("button");
  const tasks = root.querySelectorAll<HTMLInputElement>("[data-task]");
  const message = root.querySelector<HTMLElement>("[data-saved]")!;
  const key = "lbj.nset.2027.plan.v1";
  function select(length: string) {
    for (const button of buttons) {
      const active = button.dataset.length === length;
      button.setAttribute("aria-pressed", String(active));
      const panel = root.querySelector<HTMLElement>("#days-" + button.dataset.length)!;
      panel.hidden = !active;
      if (!active) continue;
      const done = panel.querySelectorAll("input:checked").length;
      panel.querySelector("progress")!.value = done;
      panel.querySelector("span")!.textContent = done===Number(length) ? "All "+length+" days complete" : done+" of "+length+" days";
    }
  }
  let length = "7";
  function update() {
    select(length);
    try {
      const done = Array.from(tasks).filter(t=>t.checked).map(t=>t.dataset.task);
      localStorage.setItem(key, JSON.stringify({length,done}));
      message.textContent = "Progress saved in this browser. Each plan has its own checklist.";
    } catch {
      message.textContent = "Progress is available until you leave this page. Browser storage is unavailable.";
    }
  }
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    if (Array.from(buttons).some(b=>b.dataset.length===saved?.length)) length = saved.length;
    if (Array.isArray(saved?.done)) for (const task of tasks) task.checked = saved.done.includes(task.dataset.task);
    if (saved) message.textContent = "Progress restored from this browser.";
  } catch {
    message.textContent = "Start with a fresh checklist. Browser storage could not be read.";
  }
  for (const button of buttons) button.addEventListener("click",()=>{
    length = button.dataset.length!;
    update();
  });
  root.addEventListener("change",update);
  select(length);
  options.hidden=false;
}
