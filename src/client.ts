import { initStudyPlan } from "./study-client";
import { initInteractive } from "./enhance";
import { initContentV2 } from "./content-v2-client";
import { calculate } from "./math";
const $ = <T extends HTMLElement = HTMLElement>(q: string) =>
  document.querySelector<T>(q);
const { path, offer, status, article, ga } = document.body.dataset;
const analytics =
  navigator.doNotTrack !== "1" && Reflect.get(window, "doNotTrack") !== "1";
const queue: IArguments[] = [];
function gtag(...args: unknown[]) {
  // GA's queue requires the original arguments object.
  // eslint-disable-next-line prefer-rest-params
  if (args.length) queue.push(arguments);
}
Object.assign(window, { dataLayer: queue });
function track(name: string, extra: Record<string, string> = {}) {
  if (analytics)
    gtag("event", name, {
      page_path: path,
      ...attribution,
      page_location: location.origin + path,
      page_referrer: "",
      ...(offer ? { offer_id: offer, status } : {}),
      ...extra,
    });
}
// Send only named campaign values. Never forward arbitrary query strings.
const query = new URLSearchParams(location.search);
const source = query.get("utm_source");
const campaign = query.get("utm_campaign");
const attribution =
  source &&
  ["instagram", "reddit", "quora", "youtube"].includes(source) &&
  campaign &&
  ["nset_2027", "delta_prep", "student_tools"].includes(campaign) &&
  query.get("utm_medium") === "social"
    ? {
        campaign_source: source,
        campaign_medium: "social",
        campaign_name: campaign,
      }
    : {};
if (analytics && ga && location.hostname === "lifebeyondjee.in") {
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + ga;
  gtag("js", new Date());
  gtag("config", ga, {
    send_page_view: false,
    ...attribution,
    page_location: location.origin + path,
    page_referrer: "",
  });
  document.head.append(tag);
}
if (path !== "/404") track("page_view");
if (offer) track("offer_view");
if (article) track("guide_view", { slug: path! });
if (path === "/mentorship")
  track("mentorship_page_visit", { placement: "mentorship" });
if (path === "/nset-preparation-resources")
  track("resource_hub_view", { placement: "resource_hub" });
for (const solution of document.querySelectorAll<HTMLDetailsElement>(
  "[data-resource-solution]",
)) {
  solution.addEventListener("toggle", () => {
    if (solution.open)
      track("resource_solution_open", {
        resource_id: solution.dataset.resourceSolution!,
        resource_category: "practice-questions",
        placement: "resource_hub",
      });
  });
}
function mentorshipProperties(element: HTMLElement) {
  const { serviceId, servicePrice, placement } = element.dataset;
  return {
    ...(serviceId ? { service_id: serviceId } : {}),
    ...(servicePrice !== undefined ? { service_price: servicePrice } : {}),
    placement: placement ?? "content",
  };
}
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        if (element.dataset.mentorshipSection)
          track("mentorship_section_view", {
            placement: element.dataset.mentorshipSection,
          });
        else track("mentorship_service_view", mentorshipProperties(element));
        observer.unobserve(element);
      }
    },
    { threshold: 0.25 },
  );
  document
    .querySelectorAll("[data-mentorship-section], [data-mentorship-service]")
    .forEach((element) => {
      if (element instanceof HTMLElement && element.dataset.mentorshipService)
        element.dataset.serviceId = element.dataset.mentorshipService;
      observer.observe(element);
    });
}
document.addEventListener("click", (e) => {
  const a = (e.target as Element).closest("a");
  if (!a) return;
  if (a.dataset.resourceId) {
    track("resource_open", {
      resource_id: a.dataset.resourceId,
      resource_category: a.dataset.resourceCategory!,
      resource_kind: a.dataset.resourceKind!,
      placement: a.dataset.placement || "resource_hub",
      destination_host: a.hostname,
    });
    return;
  }
  if (a.dataset.mentorshipEvent) {
    track(a.dataset.mentorshipEvent, mentorshipProperties(a));
    return;
  }
  if (a.hostname === "github.com" || a.protocol === "mailto:")
    track("contact_click", { channel: a.hostname || "email" });
  else if (a.origin !== location.origin)
    track(
      a.rel.includes("sponsored")
        ? "referral_outbound_click"
        : "official_source_click",
      {
        destination_host: a.hostname,
        placement:
          a.dataset.placement ?? (a.closest("footer") ? "footer" : "content"),
        ...(a.dataset.referralOffer
          ? {
              offer_id: a.dataset.referralOffer,
              status: a.dataset.referralStatus!,
            }
          : {}),
      },
    );
});
const menu = $("header button");
function toggle(open: boolean) {
  menu?.setAttribute("aria-expanded", String(open));
  $("header nav")?.classList.toggle("open", open);
}
menu?.addEventListener("click", () =>
  toggle(menu.getAttribute("aria-expanded") !== "true"),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu?.getAttribute("aria-expanded") === "true") {
    toggle(false);
    menu.focus();
  }
});
$("header nav")?.addEventListener("click", () => toggle(false));
for (const group of document.querySelectorAll<HTMLElement>(
  "[data-copy-offer]",
)) {
  const button = group.querySelector("button")!;
  const label = button.querySelector("span")!;
  let reset: number | undefined;
  button.addEventListener("click", async () => {
    const code = group.querySelector("code")!,
      message = group.querySelector<HTMLElement>(".copy-feedback")!;
    window.clearTimeout(reset);
    label.innerText = "Copy code";
    message.innerText = "";
    message.classList.remove("copied");
    button.classList.remove("copy-success");
    try {
      await navigator.clipboard.writeText(code.innerText);
      label.innerText = "Copied!";
      message.classList.add("copied");
      button.classList.add("copy-success");
      message.innerText = "Code copied";
      reset = window.setTimeout(() => {
        label.innerText = "Copy code";
        button.classList.remove("copy-success");
        message.innerText = "";
      }, 2000);
      track("referral_copy", {
        offer_id: group.dataset.copyOffer!,
        status: group.dataset.status!,
        placement:
          group.dataset.copyPlacement ?? (offer ? "detail" : "homepage"),
      });
    } catch {
      code.focus();
      const r = document.createRange();
      r.selectNodeContents(code);
      const s = getSelection();
      s?.removeAllRanges();
      s?.addRange(r);
      message.innerText = "Code selected. Use Copy or press Ctrl/Cmd+C.";
      track("referral_copy_failure", { offer_id: group.dataset.copyOffer! });
    }
  });
}
const search = $<HTMLInputElement>(".filters [type=search]"),
  filter = $<HTMLSelectElement>(".filters select");
function match() {
  let count = 0;
  for (const item of document.querySelectorAll<HTMLElement>("#library a")) {
    item.hidden = !(
      item
        .textContent!.toLowerCase()
        .includes(search!.value.trim().toLowerCase()) &&
      (filter!.value === "All topics" ||
        filter!.value === item.dataset.category)
    );
    if (!item.hidden) count++;
  }
  $("#empty")!.hidden = count > 0;
}
search?.addEventListener("input", match);
filter?.addEventListener("change", match);
const form = $<HTMLFormElement>("form[data-fee]");
if (form) {
  const out = $("output")!,
    kind = $<HTMLSelectElement>("form select");
  const updateResult = () => {
    try {
      out.innerText = calculate(
        form.dataset.fee === "true",
        kind?.value === "fixed",
        $<HTMLInputElement>("#a")!.valueAsNumber,
        $<HTMLInputElement>("#b")!.valueAsNumber,
      );
    } catch {
      out.innerText = "";
    }
  };
  form.oninput = () => {
    out.innerText = "";
    if (kind)
      $("#second")!.innerText =
        kind.value === "fixed" ? "Discount (₹)" : "Discount (%)";
    if (form.dataset.fee === "true") updateResult();
  };
  for (const b of form.querySelectorAll<HTMLButtonElement>("[data-fee-preset]"))
    b.onclick = () => {
      if (!kind) return;
      const scaler = b.dataset.feePreset === "scaler";
      kind.value = scaler ? "percent" : "fixed";
      $<HTMLInputElement>("#a")!.value = scaler ? "1000" : "2999";
      $<HTMLInputElement>("#b")!.value = scaler ? "50" : "500";
      $("#second")!.innerText = scaler ? "Discount (%)" : "Discount (₹)";
      updateResult();
    };
  const feeCopy = form.querySelector<HTMLButtonElement>("[data-fee-copy]");
  if (feeCopy)
    feeCopy.onclick = async () => {
      const status = form.querySelector<HTMLElement>("[data-fee-status]")!;
      if (!out.innerText) {
        status.textContent = "Enter a valid fee and discount first.";
        return;
      }
      try {
        await navigator.clipboard.writeText(out.innerText);
        status.textContent = "Result copied";
      } catch {
        status.textContent = "Select the result to copy manually.";
      }
    };
  form.onreset = () => {
    out.innerText = "";
    if (kind) $("#second")!.innerText = "Discount (%)";
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    try {
      out.innerText = calculate(
        form.dataset.fee === "true",
        kind?.value === "fixed",
        $<HTMLInputElement>("#a")!.valueAsNumber,
        $<HTMLInputElement>("#b")!.valueAsNumber,
      );
      track("tool_complete", { tool_id: path! });
    } catch (error) {
      out.innerText = (error as Error).message;
    }
  };
}

initInteractive(track);
initContentV2(track);

for (const button of document.querySelectorAll<HTMLButtonElement>("[data-feature-video]")) {
  if (button.closest(".home-video")) {
    const thumb = button.querySelector("img");
    if (thumb) {
      const fallback = () => { thumb.hidden = true; button.classList.add("thumbnail-unavailable"); };
      thumb.addEventListener("error", fallback);
      if (thumb.complete && !thumb.naturalWidth) fallback();
    }
  }
  button.addEventListener("click", () => {
    const id = button.dataset.featureVideo ?? "";
    if (!/^[a-zA-Z0-9_-]{11}$/.test(id)) return;
    const frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1";
    frame.title = button.dataset.videoTitle ?? "YouTube video";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.className = "featured-video-frame";
    button.replaceWith(frame);
    track("resource_video_load", { resource_id: id });
  });
}
for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-jee-download]")) {
  link.addEventListener("click", () => track("resource_pdf_download", {resource_id: link.dataset.jeeDownload ?? "", placement:link.dataset.placement || "jee_prep"}));
}


const studyPlan = document.querySelector<HTMLElement>(".study-plan");
if (studyPlan) initStudyPlan(studyPlan);

for(const link of document.querySelectorAll<HTMLAnchorElement>("a[data-jee-preview]")){
  link.addEventListener("click",()=>track("resource_pdf_preview",{resource_id:link.dataset.jeePreview!,placement:link.dataset.placement||"jee_prep"}));
}
