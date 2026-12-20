import {
  collegeCost,
  collegeRoi,
  eligibility,
  helpEmail,
  milestones,
} from "./journey";
import { money } from "./math";
type Track = (name: string, extra?: Record<string, string>) => void;
const all = <T extends HTMLElement = HTMLElement>(
  s: string,
  root: ParentNode = document,
) => Array.from(root.querySelectorAll<T>(s));
const read = (key: string): string[] => {
  try {
    const data: unknown = JSON.parse(
      localStorage.getItem("lbj-2027-v1-" + key) ?? "[]",
    );
    return Array.isArray(data) ? data.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
};
const write = (key: string, values: string[]) => {
  try {
    localStorage.setItem("lbj-2027-v1-" + key, JSON.stringify(values));
  } catch {
    /* storage can be unavailable */
  }
};
async function copy(value: string, status: HTMLElement) {
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = "Copied";
  } catch {
    status.textContent = "Copy manually: " + value;
  }
}
function download(name: string, content: string) {
  const url = URL.createObjectURL(
    new Blob([content], { type: "text/calendar" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function initInteractive(track: Track) {
  const canonical = new URL(
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ??
      "https://lifebeyondjee.in" + location.pathname,
  );
  const shareUrl = (hash = location.hash) =>
    canonical.origin + canonical.pathname + hash;
  for (const control of all("[data-share]"))
    control.onclick = async () => {
      const status = control.parentElement!.querySelector<HTMLElement>(
        "[data-share-status]",
      )!;
      try {
        if (navigator.share)
          await navigator.share({
            title: document.title,
            url: shareUrl(),
          });
        else await copy(shareUrl(), status);
        track("share_page");
      } catch {
        status.textContent = "You can use Copy link instead.";
      }
    };
  for (const control of all("[data-share-copy]"))
    control.onclick = () =>
      void copy(
        shareUrl(),
        control.parentElement!.querySelector("[data-share-status]")!,
      );
  for (const a of all<HTMLAnchorElement>("[data-whatsapp]"))
    a.onclick = () => {
      a.href =
        "https://wa.me/?text=" +
        encodeURIComponent(document.title + " " + shareUrl());
      track("share_page", { method: "whatsapp" });
    };
  for (const button of all<HTMLButtonElement>("[data-copy-text]"))
    button.onclick = () => {
      const status = document.createElement("span");
      status.setAttribute("role", "status");
      button.after(status);
      void copy(button.dataset.copyText!, status);
    };
  for (const form of all<HTMLFormElement>("[data-eligibility]"))
    form.onsubmit = (e) => {
      e.preventDefault();
      const marks = form.elements.namedItem("marks") as HTMLInputElement;
      const age = form.elements.namedItem("age") as HTMLSelectElement;
      form.querySelector("output")!.textContent = eligibility(
        marks.value === "" ? null : marks.valueAsNumber,
        age.value,
      );
      track("eligibility_check");
    };
  for (const timeline of all("[data-next-milestone]")) {
    const now = Date.now();
    const next = milestones.find(([, d]) => Date.parse(d) >= now);
    timeline.textContent = next
      ? next[0] +
        " · " +
        Math.ceil((Date.parse(next[1]) - now) / 86400000) +
        " days remaining"
      : "All listed milestones have passed. Check Scaler for the next intake.";
  }
  for (const li of all("[data-milestone]"))
    if (Date.parse(li.dataset.milestone!) < Date.now())
      li.classList.add("milestone-past");
  for (const b of all<HTMLButtonElement>("[data-calendar]"))
    b.onclick = () => {
      const [title, date] = milestones[Number(b.dataset.calendar)];
      const day = date.slice(0, 10).replaceAll("-", "");
      download(
        "nset-" + day + ".ics",
        [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//LifeBeyondJEE//NSET//EN",
          "BEGIN:VEVENT",
          "UID:nset-" + day + "@lifebeyondjee.in",
          "DTSTAMP:" +
            new Date()
              .toISOString()
              .replace(/[-:]/g, "")
              .replace(/\.\d{3}/, ""),
          title === "Application deadline"
            ? "DTSTART:" +
              new Date(date)
                .toISOString()
                .replace(/[-:]/g, "")
                .replace(/\.\d{3}/, "")
            : "DTSTART;VALUE=DATE:" + day,
          "SUMMARY:" + title + " (IST)",
          "END:VEVENT",
          "END:VCALENDAR",
        ].join("\r\n"),
      );
      b.textContent = "Calendar downloaded";
      setTimeout(() => (b.textContent = "Add to calendar"), 2200);
      track("calendar_download", { milestone: String(b.dataset.calendar) });
    };
  for (const a of all<HTMLAnchorElement>("[data-help-mail]")) {
    const details = a.closest("details")!;
    const topic = details.querySelector("select")!;
    const message = details.querySelector("textarea")!;
    topic.onchange = () => {
      const questions: Record<string, string> = {
        Application: "Could you clarify the application steps or status?",
        Payment:
          "Could you clarify payment status or available payment methods?",
        Referral:
          "Could you confirm referral eligibility and how to apply a code?",
        Eligibility:
          "Could you confirm the eligibility requirements for my situation?",
        Scholarship:
          "Could you explain scholarship criteria and application steps?",
        "Test slot": "Could you clarify how to select or change my test slot?",
      };
      message.value =
        "Hello SST Admissions,\n\n" + questions[topic.value] + "\n\nThank you.";
    };
    a.onclick = () => {
      const root = a.closest("details")!;
      a.href =
        "mailto:" +
        helpEmail +
        "?subject=" +
        encodeURIComponent(root.querySelector("select")!.value) +
        "&body=" +
        encodeURIComponent(root.querySelector("textarea")!.value);
    };
  }
  for (const root of all("[data-checklist]")) {
    const key = root.dataset.checklist!;
    const boxes = all<HTMLInputElement>("[data-check-index]", root);
    const saved = read(key);
    const update = () => {
      const checked = boxes
        .filter((b) => b.checked)
        .map((b) => b.dataset.checkIndex!);
      write(key, checked);
      root.querySelector("progress")!.value = checked.length;
      root.querySelector("[data-check-progress]")!.textContent =
        checked.length + " of " + boxes.length + " complete";
    };
    boxes.forEach((b) => {
      b.checked = saved.includes(b.dataset.checkIndex!);
      b.onchange = () => {
        update();
        track("checklist_update", { checklist: key });
      };
    });
    root.querySelector<HTMLButtonElement>("[data-check-reset]")!.onclick =
      () => {
        boxes.forEach((b) => (b.checked = false));
        update();
      };
    update();
  }
  const controls = document.querySelector("[data-resource-controls]");
  if (controls) {
    const items = all("[data-resource-entry]");
    const saved = new Set(read("saved"));
    const done = new Set(read("done"));
    const render = () => {
      let count = 0;
      const search = (
        controls.querySelector("[data-res-search]") as HTMLInputElement
      ).value
        .trim()
        .toLowerCase();
      const topic = (
        controls.querySelector("[data-res-topic]") as HTMLSelectElement
      ).value;
      const kind = (
        controls.querySelector("[data-res-kind]") as HTMLSelectElement
      ).value;
      const duration = (
        controls.querySelector("[data-res-duration]") as HTMLSelectElement
      ).value;
      const only = (
        controls.querySelector("[data-res-saved]") as HTMLInputElement
      ).checked;
      items.forEach((item) => {
        const a = item.querySelector<HTMLAnchorElement>("[data-resource-id]")!;
        const id = a.dataset.resourceId!;
        const runtime = Number(item.dataset.duration);
        item.hidden = !(
          item.textContent!.toLowerCase().includes(search) &&
          (!topic || topic === a.dataset.resourceCategory) &&
          (!kind || kind === a.dataset.resourceKind) &&
          (!duration ||
            (runtime > 0 &&
              (duration === "short" ? runtime < 1200 : runtime >= 1200))) &&
          (!only || saved.has(id))
        );
        if (!item.hidden) count++;
      });
      controls.querySelector("[data-res-count]")!.textContent = count
        ? count + " resources found"
        : "No matches. Try another filter.";
    };
    items.forEach((item) => {
      const a = item.querySelector<HTMLAnchorElement>("[data-resource-id]")!;
      const id = a.dataset.resourceId!;
      for (const [key, set] of [
        ["saved", saved],
        ["done", done],
      ] as const) {
        const b = item.querySelector<HTMLButtonElement>("[data-" + key + "]")!;
        const update = () => {
          b.setAttribute("aria-pressed", String(set.has(id)));
          b.textContent =
            key === "saved"
              ? set.has(id)
                ? "Saved"
                : "Save"
              : set.has(id)
                ? "Completed"
                : "Mark complete";
        };
        b.onclick = () => {
          if (set.has(id)) set.delete(id);
          else set.add(id);
          write(key, [...set]);
          update();
          render();
          track("resource_" + key, { resource_id: id });
        };
        update();
      }
      const play = item.querySelector<HTMLButtonElement>("[data-video]");
      if (play)
        play.onclick = () => {
          const frame = document.createElement("iframe");
          frame.src =
            "https://www.youtube-nocookie.com/embed/" + play.dataset.video;
          frame.title = a.textContent!.trim();
          frame.loading = "lazy";
          frame.allowFullscreen = true;
          frame.className = "resource-video";
          play.replaceWith(frame);
          track("resource_video_load", { resource_id: id });
        };
    });
    controls.addEventListener("input", render);
    const topicLinks = all<HTMLAnchorElement>(".resource-jump a");
    const groups = all(".resource-group");
    const updateTopic = () => {
      const current = groups
        .filter((g) => g.getBoundingClientRect().top < 180)
        .at(-1);
      topicLinks.forEach((a) =>
        a.hash === "#" + current?.id
          ? a.setAttribute("aria-current", "location")
          : a.removeAttribute("aria-current"),
      );
    };
    addEventListener("scroll", updateTopic, { passive: true });
    updateTopic();
    for (const group of groups) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "heading-copy";
      button.textContent = "Copy topic link";
      const status = document.createElement("span");
      status.setAttribute("role", "status");
      button.onclick = () => void copy(shareUrl("#" + group.id), status);
      group.querySelector("h2")?.after(button, status);
    }
    const resume = document.createElement("p");
    controls.append(resume);
    const updateResume = () => {
      resume.replaceChildren();
      const next = items.find(
        (item) =>
          !done.has(
            item.querySelector<HTMLAnchorElement>("[data-resource-id]")!.dataset
              .resourceId!,
          ),
      );
      if (!next) {
        resume.textContent = "All listed resources marked complete.";
        return;
      }
      const link = next.querySelector<HTMLAnchorElement>("[data-resource-id]")!;
      const target = document.createElement("a");
      target.href = "#" + next.closest(".resource-group")?.id;
      target.textContent = "Continue: " + link.textContent;
      resume.append(target);
    };
    controls.addEventListener("click", () => setTimeout(updateResume, 0));
    updateResume();
    render();
  }
  const delta = document.querySelector<HTMLSelectElement>(
    "[data-delta-choice]",
  );
  if (delta)
    delta.onchange = () => {
      const choices = [
        "Elevate: interview mock practice",
        "Achiever: mock tests and interviews",
        "Elite: recorded syllabus and mentor support",
      ];
      const links = [
        "0b50690e-a69a-4814-a22f-bba66f54e9ef",
        "9a7f47f6-ca4f-4dd3-8fe8-caaf8b82022c",
        "33aef261-f9bc-47c0-a4a0-e18297490021",
      ];
      const a = document.querySelector<HTMLAnchorElement>("[data-delta-link]")!;
      document.querySelector("[data-delta-answer]")!.textContent =
        delta.value === ""
          ? "Start with free practice in this hub."
          : choices[Number(delta.value)];
      a.hidden = delta.value === "";
      if (!a.hidden)
        a.href =
          "https://www.thedelta.co.in/programmes/" + links[Number(delta.value)];
      track("delta_finder");
    };
  const mentor = document.querySelector<HTMLSelectElement>(
    "[data-mentor-choice]",
  );
  if (mentor)
    mentor.onchange = () => {
      const i = Number(mentor.value);
      document.querySelector("[data-mentor-answer]")!.textContent = [
        "Free introductory call",
        "NSET & interview guidance · ₹49 listed",
        "Honest SST student insights · ₹99 listed",
      ][i];
      document.querySelector<HTMLAnchorElement>("[data-mentor-link]")!.href =
        "https://topmate.io/deepakkushwaha/" +
        ["2468340", "2468355", "2468370"][i];
      track("mentorship_finder");
    };
  for (const form of all<HTMLFormElement>("[data-college-tool]")) {
    const output = form.querySelector<HTMLElement>("[data-financial-result]")!;
    const chart = form.querySelector<HTMLElement>("[data-financial-chart]")!;
    const remember = form.querySelector<HTMLInputElement>(
      "[data-save-finance]",
    )!;
    const storageKey = "lbj-finance-v1-" + form.dataset.collegeTool;
    const fields = all<HTMLInputElement | HTMLSelectElement>(
      "input[name],select[name]",
      form,
    );
    try {
      const saved: unknown = JSON.parse(
        localStorage.getItem(storageKey) ?? "null",
      );
      if (saved && typeof saved === "object") {
        for (const field of fields) {
          const value: unknown = Reflect.get(saved, field.name);
          if (typeof value === "string") field.value = value;
        }
        remember.checked = true;
      }
    } catch {
      /* local storage unavailable */
    }
    function saveInputs() {
      try {
        if (remember.checked)
          localStorage.setItem(
            storageKey,
            JSON.stringify(
              Object.fromEntries(fields.map((f) => [f.name, f.value])),
            ),
          );
        else localStorage.removeItem(storageKey);
      } catch {
        /* local storage unavailable */
      }
    }
    remember.onchange = saveInputs;
    function drawRows(rows: { label: string; amount: number }[]) {
      chart.replaceChildren();
      const max = Math.max(1, ...rows.map((r) => Math.abs(r.amount)));
      for (const row of rows) {
        const item = document.createElement("div");
        item.className = "finance-bar";
        const label = document.createElement("span");
        label.textContent = row.label + " � " + money(row.amount);
        const bar = document.createElement("progress");
        bar.max = max;
        bar.value = Math.abs(row.amount);
        bar.setAttribute("aria-label", label.textContent);
        if (row.amount < 0) bar.classList.add("negative");
        item.append(label, bar);
        chart.append(item);
      }
    }
    const n = (name: string) =>
      Number((form.elements.namedItem(name) as HTMLInputElement | null)?.value ?? 0);
    let transfer:
      { cost: number; years: number; tuitionPortion: number } | undefined;
    const refresh = (explicit = false) => {
      for (const field of fields) {
        const slider = form.querySelector<HTMLInputElement>(
          '[data-slider="' + field.name + '"]',
        );
        if (slider) slider.value = field.value;
        const formatted = form.querySelector<HTMLElement>(
          '[data-formatted="' + field.name + '"]',
        );
        if (formatted)
          formatted.textContent =
            field instanceof HTMLInputElement &&
            field.value !== "" &&
            Number(field.value) >= 1000
              ? Number(field.value).toLocaleString("en-IN")
              : "";
      }
      if (
        !form.checkValidity() ||
        (form.dataset.collegeTool === "roi" && n("tuitionPortion") > n("cost"))
      ) {
        output.textContent =
          "Enter valid values; tuition must not exceed total cost.";
        chart.replaceChildren();
        transfer = undefined;
        return;
      }
      const scenario =
        n("scenario") === 0.8
          ? n("conservative") / 100
          : n("scenario") === 1.2
            ? n("optimistic") / 100
            : 1;
      const roi = form.dataset.collegeTool === "roi";
      if (roi) {
        const result = collegeRoi({
          cost: n("cost"),
          years: n("years"),
          scholarship: n("scholarship"),
          tuitionPortion: n("tuitionPortion"),
          annual: n("annual") * scenario,
          growth: n("growth"),
          search: n("search"),
          expenses: n("expenses"),
          horizon: n("horizon"),
          alternativeCost: n("alternativeCost"),
          alternativeYears: n("alternativeYears"),
          alternativeAnnual: n("alternativeAnnual"),
          alternativeGrowth: n("alternativeGrowth"),
          alternativeSearch: n("alternativeSearch"),
          alternativeExpenses: n("alternativeExpenses"),
        });
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 600 280");
        svg.setAttribute("role", "img");
        svg.setAttribute(
          "aria-label",
          "Cumulative cash flow for both pathways. Exact values follow in the text.",
        );
        const values = result.points.flatMap((p) => [
          p.primary,
          p.alternative,
          0,
        ]);
        const low = Math.min(...values),
          high = Math.max(...values);
        const x = (year: number) => 45 + (year / n("horizon")) * 525;
        const y = (value: number) =>
          240 - ((value - low) / Math.max(1, high - low)) * 205;
        const line = (
          x1: number,
          y1: number,
          x2: number,
          y2: number,
          color: string,
        ) => {
          const l = document.createElementNS(svgNS, "line");
          for (const [k, v] of Object.entries({
            x1,
            y1,
            x2,
            y2,
            stroke: color,
          }))
            l.setAttribute(k, String(v));
          svg.append(l);
        };
        line(45, y(0), 570, y(0), "#64748b");
        for (const [key, color] of [
          ["primary", "#1759b5"],
          ["alternative", "#a45216"],
        ] as const) {
          const path = document.createElementNS(svgNS, "polyline");
          path.setAttribute(
            "points",
            result.points.map((p) => x(p.year) + "," + y(p[key])).join(" "),
          );
          path.setAttribute("fill", "none");
          path.setAttribute("stroke", color);
          path.setAttribute("stroke-width", "3");
          svg.append(path);
        }
        if (result.breakEven !== undefined)
          line(x(result.breakEven), 35, x(result.breakEven), 240, "#168146");
        const legend = document.createElement("p");
        legend.textContent =
          "Blue: your pathway · Brown: alternative · Grey: zero · Green: break-even";
        chart.replaceChildren(svg, legend);
        output.textContent =
          "Monthly available after living expenses at first job: " +
          money((n("annual") * scenario) / 12 - n("expenses")) +
          "\nYour cumulative cash flow: " +
          money(result.final.primary) +
          " · Alternative: " +
          money(result.final.alternative) +
          " · Break-even: " +
          (result.breakEven === undefined
            ? "outside horizon"
            : "year " + result.breakEven) +
          " · Comparative ROI: " +
          (result.comparative === null
            ? "not applicable"
            : result.comparative.toFixed(1) + "%") +
          "\n" +
          result.points
            .map(
              (p) =>
                "Year " +
                p.year +
                ": " +
                money(p.primary) +
                " vs " +
                money(p.alternative),
            )
            .join("\n");
      } else {
        const result = collegeCost({
          years: n("years"),
          admission: n("admission"),
          tuition: [
            n("tuition"),
            n("tuition2") || n("tuition"),
            n("tuition3") || n("tuition"),
            n("tuition4") || n("tuition"),
          ],
          hostel: n("hostel"),
          mess: n("mess"),
          scholarship: n("scholarship"),
          parallel: n("parallel"),
          transport: n("transport"),
          equipment: n("equipment"),
          personal: n("personal"),
          travel: n("travel"),
          inflation: n("inflation"),
          deposit: n("deposit"),
          accommodationYears: n("accommodationYears"),
        });
        const tuition = result.yearly.reduce((t, p) => t + p.tuition, 0);
        drawRows([
          { label: "Net tuition", amount: tuition },
          {
            label: "Living and recurring fees",
            amount: result.yearly.reduce((t, p) => t + p.living, 0),
          },
          {
            label: "Admission and equipment",
            amount: result.yearly.reduce((t, p) => t + p.oneTime, 0),
          },
          { label: "Refundable deposit (separate)", amount: n("deposit") },
        ]);
        transfer = {
          cost: result.total,
          years: n("years"),
          tuitionPortion: tuition,
        };
        output.textContent =
          "Net cost: " +
          money(result.total) +
          " · Cash required incl. deposit: " +
          money(result.cash) +
          " · Average monthly cost: " +
          money(result.monthly) +
          "\n" +
          result.yearly
            .map(
              (p, i) =>
                "Year " +
                (i + 1) +
                ": tuition " +
                money(p.tuition) +
                ", living " +
                money(p.living) +
                ", one-time " +
                money(p.oneTime),
            )
            .join("\n");
      }
      saveInputs();
      if (explicit)
        track("tool_complete", { tool_id: form.dataset.collegeTool! });
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      refresh(true);
    };
    form.addEventListener("input", (e) => {
      const target = e.target as HTMLInputElement;
      if (target.dataset.slider)
        (
          form.elements.namedItem(target.dataset.slider) as HTMLInputElement
        ).value = target.value;
      refresh();
    });
    const transferButton = form.querySelector<HTMLButtonElement>(
      "[data-transfer-cost]",
    );
    if (transferButton)
      transferButton.onclick = () => {
        if (!transfer) return;
        try {
          sessionStorage.setItem("lbj-roi-transfer", JSON.stringify(transfer));
          location.assign("/tools/college-roi-calculator");
        } catch {
          output.textContent +=
            " · Transfer unavailable; enter net cost manually.";
        }
      };
    if (form.dataset.collegeTool === "roi") {
      try {
        const data = JSON.parse(
          sessionStorage.getItem("lbj-roi-transfer") ?? "null",
        );
        if (data) {
          for (const key of ["cost", "years", "tuitionPortion"])
            (form.elements.namedItem(key) as HTMLInputElement).value = String(
              data[key],
            );
          (form.elements.namedItem("scholarship") as HTMLInputElement).value =
            "0";
          sessionStorage.removeItem("lbj-roi-transfer");
        }
      } catch {
        /* storage unavailable */
      }
    }

    const preset = form.querySelector<HTMLSelectElement>("[data-cost-preset]");
    if (preset)
      preset.onchange = () => {
        if (!preset.value) return;
        const cs = preset.value === "cs";
        const values = {
          years: 4,
          accommodationYears: 3,
          admission: 50000,
          tuition: cs ? 450000 : 500000,
          tuition2: cs ? 525000 : 550000,
          tuition3: cs ? 525000 : 550000,
          tuition4: 250000,
          hostel: 136000,
          mess: 60000,
          deposit: 25000,
        };
        for (const [name, value] of Object.entries(values))
          (form.elements.namedItem(name) as HTMLInputElement).value =
            String(value);
        refresh();
      };
    form.onreset = () => {
      output.textContent = "";
      chart.replaceChildren();
      remember.checked = false;
      saveInputs();
      setTimeout(() => refresh(), 0);
    };
    form.querySelector<HTMLButtonElement>("[data-print]")!.onclick = () =>
      window.print();
    form.querySelector<HTMLButtonElement>("[data-copy-result]")!.onclick =
      () => {
        const status = document.createElement("span");
        status.setAttribute("role", "status");
        output.after(status);
        void copy(output.textContent!, status);
      };
    refresh();
  }
  const referral = document.querySelector<HTMLElement>("[data-copy-offer]");
  if (
    referral &&
    document.body.dataset.offer &&
    "IntersectionObserver" in window
  ) {
    const sticky = document.createElement("div");
    sticky.className = "sticky-referral";
    sticky.hidden = true;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Copy " + referral.querySelector("code")!.textContent;
    button.onclick = async () => {
      const code = referral.querySelector("code")!;
      try {
        await navigator.clipboard.writeText(code.textContent!);
        label.textContent = "Code copied";
        track("referral_copy", {
          offer_id: referral.dataset.copyOffer!,
          placement: "sticky",
          status: referral.dataset.status!,
        });
        window.setTimeout(() => (label.textContent = "Referral code"), 2000);
      } catch {
        code.scrollIntoView({ block: "center" });
        referral.querySelector("button")!.click();
      }
    };
    const label = document.createElement("span");
    label.textContent = "Referral code";
    label.setAttribute("role", "status");
    sticky.append(label, button);
    const destination = document.querySelector<HTMLAnchorElement>(
      "[data-offer-apply]",
    );
    if (destination) {
      const apply = document.createElement("a");
      apply.className = "button";
      apply.href = destination.href;
      apply.textContent = document.body.dataset.offer === "delta" ? "View courses" : "Apply";
      apply.rel = destination.rel;
      sticky.append(apply);
    }
    document.body.append(sticky);
    new IntersectionObserver((entries) => {
      sticky.hidden =
        entries[0].isIntersecting || entries[0].boundingClientRect.top > 0;
    }).observe(referral);
  }
  for (const d of all<HTMLDetailsElement>("[data-resource-solution]")) {
    const answer = d.dataset.resourceSolution;
    const expected =
      answer === "linear-equation"
        ? "5"
        : answer === "direction-sense"
          ? "10"
          : "1/3";
    const question = d.querySelector("summary")!;
    const prompt = document.createElement("p");
    prompt.textContent = question.textContent;
    const group = document.createElement("div");
    group.className = "actions";
    const input = document.createElement("input");
    input.type = "text";
    input.setAttribute(
      "aria-label",
      "Your answer: " + d.querySelector("summary")!.textContent,
    );
    input.placeholder = "Your answer";
    const check = document.createElement("button");
    check.type = "button";
    check.textContent = "Check answer";
    const feedback = document.createElement("span");
    feedback.setAttribute("role", "status");
    check.onclick = () => {
      feedback.textContent =
        input.value.trim().replaceAll(" ", "") === expected
          ? "Correct!"
          : "Try again, or open the worked solution.";
      track("practice_answer_check", { question_id: answer! });
    };
    group.append(input, check, feedback);
    question.textContent = "Show worked solution";
    d.before(prompt, group);
  }
  const article = document.querySelector(".split.article");
  if (article) {
    const sections = all("article section[id]", article);
    const articleBody = article.querySelector("article")!;
    const toc = article.querySelector<HTMLDetailsElement>(".guide-toc");
    if (toc && matchMedia("(max-width: 740px)").matches) {
      toc.open = false;
      article.before(toc);
    }
    const duration = document.createElement("p");
    duration.className = "fine";
    duration.textContent =
      Math.max(
        1,
        Math.ceil(articleBody.textContent!.trim().split(/\s+/).length / 220),
      ) + " min read";
    articleBody.prepend(duration);
    for (const section of sections) {
      const heading = section.querySelector("h2");
      if (!heading) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "heading-copy";
      button.textContent = "Copy section link";
      const status = document.createElement("span");
      status.setAttribute("role", "status");
      button.onclick = () => void copy(shareUrl("#" + section.id), status);
      heading.after(button, status);
    }
    const back = document.createElement("a");
    back.href = "#";
    back.textContent = "Back to top";
    articleBody.append(back);
    const bar = document.createElement("progress");
    bar.className = "reading-progress";
    bar.max = 100;
    bar.value = 0;
    bar.setAttribute("aria-label", "Reading progress");
    document.body.append(bar);
    const update = () => {
      const rect = article.getBoundingClientRect();
      bar.value = Math.max(
        0,
        Math.min(
          100,
          (-rect.top / Math.max(1, rect.height - innerHeight)) * 100,
        ),
      );
      const current =
        sections.filter((s) => s.getBoundingClientRect().top < 160).at(-1) ??
        sections[0];
      all<HTMLAnchorElement>("aside a[href^='#']", article).forEach((a) =>
        a.hash === "#" + current?.id
          ? a.setAttribute("aria-current", "location")
          : a.removeAttribute("aria-current"),
      );
    };
    addEventListener("scroll", update, { passive: true });
    update();
  }
}
