import { jeeMarks, percentage, subjects, type PercentMode } from "./exam-tools";

export function initContentV2(
  track: (event: string, fields: Record<string, string>) => void,
) {
  for (const quick of document.querySelectorAll<HTMLFormElement>(
    "[data-home-tool]",
  )) {
    const out = quick.querySelector("output")!;
    const value = (name: string) =>
      Number(
        (quick.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement)
          .value,
      );
    const calculateQuick = () => {
      if (!quick.checkValidity()) {
        out.textContent = "Check inputs";
        return;
      }
      if (quick.dataset.homeTool === "marks") {
        const correct = value("correct"),
          wrong = value("wrong");
        out.textContent =
          Number.isInteger(correct) &&
          Number.isInteger(wrong) &&
          correct >= 0 &&
          wrong >= 0 &&
          correct + wrong <= 75
            ? String(4 * correct - wrong)
            : "Max 75 answers";
      } else {
        const tuition = value("tuition"),
          living = value("living"),
          years = value("years");
        out.textContent =
          [tuition, living, years].every(Number.isFinite) &&
          tuition >= 0 &&
          living >= 0 &&
          years >= 1
            ? new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format((tuition + living) * years)
            : "Check inputs";
      }
    };
    quick.addEventListener("input", calculateQuick);
    quick.addEventListener("change", calculateQuick);
    quick.addEventListener("submit", (event) => {
      event.preventDefault();
      calculateQuick();
    });
  }
  const rawScore = document.querySelector<HTMLFormElement>("[data-raw-score]");
  if (rawScore) {
    const output =
      rawScore.querySelector<HTMLOutputElement>("[data-raw-result]")!;
    const original = output.textContent;
    rawScore.addEventListener("submit", (event) => {
      event.preventDefault();
      const marks = (rawScore.elements.namedItem("marks") as HTMLInputElement)
        .valueAsNumber;
      output.textContent =
        Number.isInteger(marks) && marks >= -75 && marks <= 300
          ? `${(marks / 3).toFixed(2)}% of maximum marks. NTA percentile unavailable.`
          : "Enter a whole score between -75 and 300.";
    });
    rawScore.addEventListener("reset", () => {
      output.textContent = original;
    });
  }
  for (const container of document.querySelectorAll<HTMLElement>(
    "[data-v2-filter]",
  )) {
    const search =
      container.querySelector<HTMLInputElement>("[data-v2-search]")!;
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>("[data-search-item]"),
    );
    const empty = container.querySelector<HTMLElement>("[data-v2-empty]")!;
    const wrapper = container.querySelector<HTMLElement>("[data-home-results]");
    const update = () => {
      const query = search.value.trim().toLowerCase();
      const matches = query.split(/\s+/);
      for (const card of cards)
        card.hidden = !matches.every((term) =>
          card.textContent!.toLowerCase().includes(term),
        );
      empty.hidden = cards.some((card) => !card.hidden);
      if (wrapper) wrapper.hidden = !query;
    };
    search.addEventListener("input", update);
    search.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        search.value = "";
        update();
      }
      if (event.key === "ArrowDown" || event.key === "Enter") {
        const first = cards.find((card) => !card.hidden);
        if (first && search.value.trim()) {
          event.preventDefault();
          (first.querySelector<HTMLElement>("summary") ?? first).focus();
        }
      }
    });
  }
  const form = document.querySelector<HTMLFormElement>("[data-jee-marks]");
  if (form) {
    const output =
      document.querySelector<HTMLOutputElement>("[data-jee-result]")!;
    const calculate = () => {
      try {
        const data = subjects.map((_, index) => ({
          correct: (
            form.elements.namedItem(`correct${index}`) as HTMLInputElement
          ).valueAsNumber,
          wrong: (form.elements.namedItem(`wrong${index}`) as HTMLInputElement)
            .valueAsNumber,
        }));
        const result = jeeMarks(data);
        result.scores.forEach((score, index) => {
          document.querySelector(`[data-unattempted="${index}"]`)!.textContent =
            String(score.unattempted);
        });
        output.textContent = `${result.total} / 300\n${(result.total / 3).toFixed(2)}% of maximum marks\n${result.scores.map((score, index) => `${subjects[index]}: ${score.marks}`).join("\n")}`;
        return true;
      } catch (error) {
        output.textContent = (error as Error).message;
        for (const item of form.querySelectorAll("[data-unattempted]"))
          item.textContent = "Unavailable";
        return false;
      }
    };
    form.addEventListener("input", calculate);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (calculate()) track("tool_complete", { tool_id: "jee_marks" });
    });
    form.addEventListener("reset", () => setTimeout(calculate));
  }
  const percent = document.querySelector<HTMLFormElement>(
    "[data-percent-plus]",
  );
  if (percent) {
    const output = document.querySelector<HTMLOutputElement>(
      "[data-percent-result]",
    )!;
    const mode = percent.elements.namedItem("mode") as HTMLSelectElement;
    const a = percent.elements.namedItem("a") as HTMLInputElement;
    const b = percent.elements.namedItem("b") as HTMLInputElement;
    const labels: Record<PercentMode, [string, string]> = {
      of: ["Percentage", "Number"],
      change: ["Old value", "New value"],
      target: ["Target percentage", "Maximum marks"],
      marks: ["Obtained marks", "Maximum marks"],
    };
    const update = () => {
      const [first, second] = labels[mode.value as PercentMode];
      a.parentElement!.firstChild!.textContent = first;
      b.parentElement!.firstChild!.textContent = second;
      output.textContent = "Enter values.";
    };
    mode.addEventListener("change", update);
    percent.addEventListener("submit", (event) => {
      event.preventDefault();
      try {
        const result = percentage(
          mode.value as PercentMode,
          a.valueAsNumber,
          b.valueAsNumber,
        );
        output.textContent =
          new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(
            result,
          ) + (mode.value === "marks" || mode.value === "change" ? "%" : "");
        track("tool_complete", { tool_id: "percentage_extra" });
      } catch (error) {
        output.textContent = (error as Error).message;
      }
    });
    percent.addEventListener("reset", () => setTimeout(update));
  }
  for (const button of document.querySelectorAll<HTMLButtonElement>(
    "[data-v2-copy]",
  ))
    button.addEventListener("click", async () => {
      const output = document.querySelector(button.dataset.v2Copy!)!;
      const status = button.parentElement!.querySelector<HTMLElement>(
        "[data-v2-copy-status]",
      )!;
      try {
        await navigator.clipboard.writeText(output.textContent!);
        status.textContent = "Result copied";
      } catch {
        status.textContent =
          "Copy unavailable. Select the result text to copy.";
      }
    });
  const planner = document.querySelector<HTMLFormElement>("[data-plan-form]");
  if (planner) {
    const storage = "lbj-study-plan-v2";
    const status = document.querySelector<HTMLElement>("[data-plan-status]")!;
    const tasks = document.querySelector<HTMLElement>("[data-plan-tasks]")!;
    const select = (name: string) =>
      planner.elements.namedItem(name) as HTMLSelectElement;
    type Plan = {
      days: string;
      level: string;
      minutes: string;
      done: boolean[];
    };
    let plan: Plan | null = null;
    const save = () => {
      try {
        localStorage.setItem(storage, JSON.stringify(plan));
      } catch {
        /* private storage can be unavailable */
      }
    };
    const render = () => {
      if (!plan) return;
      const current = plan;
      const minutes = Number(current.minutes);
      const proportions =
        current.level === "revision" ? [0.25, 0.25] : [0.4, 0.3];
      const first = Math.round(minutes * proportions[0]),
        second = Math.round(minutes * proportions[1]);
      const entries = [
        ["Review mathematics", "#mathematics", first],
        ["Practise logical reasoning", "#logical-reasoning", second],
        [
          "Solve and review practice questions",
          "#practice-questions",
          minutes - first - second,
        ],
      ] as const;
      status.textContent = `${current.days} day plan · ${minutes} min per day · ${current.done.filter(Boolean).length} of 3 tasks complete`;
      tasks.replaceChildren();
      entries.forEach(([title, href, time], i) => {
        const row = document.createElement("div");
        row.className = "plan-task";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = current.done[i] ?? false;
        checkbox.setAttribute("aria-label", `Complete ${title}`);
        const link = document.createElement("a");
        link.href = href;
        link.textContent = title;
        const duration = document.createElement("span");
        duration.textContent = `${time} min`;
        checkbox.addEventListener("change", () => {
          current.done[i] = checkbox.checked;
          save();
          render();
        });
        row.append(checkbox, link, duration);
        tasks.append(row);
      });
    };
    try {
      const saved = JSON.parse(
        localStorage.getItem(storage) || "null",
      ) as Plan | null;
      if (
        saved &&
        ["7", "14", "21", "30"].includes(saved.days) &&
        ["start", "basics", "revision"].includes(saved.level) &&
        ["30", "60", "90", "120", "180"].includes(saved.minutes) &&
        Array.isArray(saved.done) &&
        saved.done.length === 3 &&
        saved.done.every((x) => typeof x === "boolean")
      ) {
        plan = saved;
        select("days").value = saved.days;
        select("level").value = saved.level;
        select("minutes").value = saved.minutes;
        render();
      }
    } catch {
      /* ignore invalid saved data */
    }
    planner.addEventListener("submit", (event) => {
      event.preventDefault();
      plan = {
        days: select("days").value,
        level: select("level").value,
        minutes: select("minutes").value,
        done: [false, false, false],
      };
      save();
      render();
      track("study_plan_created", { tool_id: "nset_plan" });
    });
    planner.addEventListener("reset", () => {
      plan = null;
      try {
        localStorage.removeItem(storage);
      } catch {
        /* ignore */
      }
      tasks.replaceChildren();
      status.textContent =
        "Build your plan to get time allocations and links to free exercises.";
    });
  }
}
