import data from "./referrals.json";
export const { domain, asOf } = data;
export { calculate, money } from "./math";
type Status =
  "pending" | "draft" | "code-only" | "active" | "paused" | "expired";
export const showsCode = (status: Status) =>
  status === "code-only" || status === "active";
export type Offer = (typeof data.offers)[number] & {
  title: string;
  summary: string;
  publication: Status;
  destinationTested: boolean;
  codeConfirmed: boolean;
  sourceConfirmed: boolean;
  benefitConfirmed: boolean;
  promotionAllowed: boolean;
  cohort: string | null;
  verifiedAt: string | null;
  expiresAt: string | null;
  steps: string[];
};
const names = [
  ["Scaler NSET", "Scaler School of Technology"],
  ["Delta Education", "NSET preparation courses"],
  ["SSB Undergraduate", "Scaler School of Business"],
];
export const offers: Offer[] = data.offers.map((o, i) => ({
  ...o,
  title: names[i][0],
  summary: names[i][1],
  publication: o.status === "code-only" ? "code-only" : "pending",
  destinationTested: o.id === "delta" || o.id === "sst-nset",
  sourceConfirmed: i < 2,
  codeConfirmed: !!o.code,
  benefitConfirmed: false,
  promotionAllowed: false,
  cohort: o.cycle ?? null,
  verifiedAt: null,
  expiresAt: null,
  steps: [],
}));
export function state(
  o: Offer,
  today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Kolkata" }),
): Status {
  const origin =
    o.id === "delta" ? "https://www.thedelta.co.in" : "https://www.scaler.com";
  for (const link of [o.referralUrl, o.officialInfoUrl, o.officialFaqUrl]) {
    if (link) {
      const url = new URL(link);
      if (url.origin !== origin || url.username || url.password)
        throw Error("Unexpected provider");
    }
  }
  if (
    o.courses?.some((c) => c.standardPrice - c.discountedPrice !== o.discount)
  )
    throw Error("Invalid course price");
  if (o.id === "delta" && o.referralUrl !== origin + "/r/" + o.code)
    throw Error("Invalid token");
  if (o.expiresAt && o.expiresAt < today) return "expired";
  // A published code does not establish a checkout benefit.
  if (o.publication === "code-only") {
    const destination = o.id === "sst-nset" ? o.officialInfoUrl : o.referralUrl;
    return o.code &&
      o.codeConfirmed &&
      o.sourceConfirmed &&
      destination &&
      o.destinationTested
      ? "code-only"
      : "pending";
  }
  if (o.publication !== "active") return o.publication;
  if (
    !o.code ||
    !o.codeConfirmed ||
    !o.referralUrl ||
    !o.destinationTested ||
    !o.sourceConfirmed ||
    !o.benefitConfirmed ||
    !o.promotionAllowed ||
    !o.cohort ||
    !o.steps.length ||
    !o.discount ||
    !o.verifiedAt ||
    o.verifiedAt > today ||
    !(Date.parse(today) - Date.parse(o.verifiedAt) <= 30 * 86400000)
  )
    return "pending";
  return "active";
}
export const [sst, delta, ssb] = offers;
export const pdf =
  "https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/259/364/original/NSET_Guide_2027.pdf?1796966884";
export const sstProgramme = "https://www.scaler.com/school-of-technology/";
export const sstFees = sst.officialInfoUrl + "#fees";
export const sstScholarships = sst.officialInfoUrl + "#scholarship";
export const sstDegree = "https://www.scaler.com/school-of-technology/certification";
export const sstStudentDirectory = "https://www.scaler.com/school-of-technology/alum-directory/";
export const sstCampus = "https://www.scaler.com/school-of-technology/campus-life/";
export const admission = "/guides/scaler-nset-admission",
  pattern = "/guides/nset-syllabus-exam-pattern",
  registration = "/nset-registration-guide",
  review = "/scaler-school-of-technology-review",
  faq = "/scaler-nset-faq";
