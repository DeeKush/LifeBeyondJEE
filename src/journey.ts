import { sst } from "./model";
export const milestones = [
  ["Application deadline", "2027-01-09T23:59:00+05:30"],
  ["NSET", "2027-01-10T00:00:00+05:30"],
  ["Result", "2027-01-12T00:00:00+05:30"],
  ["Interviews begin", "2027-01-13T00:00:00+05:30"],
  ["Final offer", "2027-01-16T00:00:00+05:30"],
] as const;
export const checklist = [
  "Check eligibility",
  "Read official admissions requirements",
  "Gather Class X and XII documents",
  "Create application account",
  "Complete personal and academic information",
  "Review programme and fees",
  "Check any referral terms",
  "Review application before payment",
  "Pay through the official portal",
  "Select available NSET slot",
  "Review official practice material",
  "Check result and interview instructions",
];
export const helpEmail = "admissions_sst@scaler.com";
export const officialAdmissions = sst.officialInfoUrl!;
export function eligibility(marks: number | null, age: string) {
  if (age === "no" || (marks !== null && marks < 60))
    return "Based on these answers, you may not meet the published criteria. Confirm with Scaler.";
  if (marks === null || age !== "yes")
    return "Eligibility is uncertain. Confirm your result and age requirement with Scaler.";
  return "You appear to meet the published mathematics and age criteria. Scaler determines final eligibility.";
}
export type CostInputs = {
  years: number;
  admission: number;
  tuition: number[];
  hostel: number;
  mess: number;
  scholarship: number;
  parallel: number;
  transport: number;
  equipment: number;
  personal: number;
  travel: number;
  inflation: number;
  deposit: number;
  accommodationYears?: number;
};
export function collegeCost(i: CostInputs) {
  const yearly = Array.from({ length: i.years }, (_, year) => {
    const tuition = Math.max(
      0,
      (i.tuition[year] ?? i.tuition[0] ?? 0) * (1 - i.scholarship / 100),
    );
    const living =
      ((year < (i.accommodationYears ?? i.years) ? i.hostel + i.mess : 0) +
        i.parallel +
        i.transport +
        i.personal * 12 +
        i.travel) *
      (1 + i.inflation / 100) ** year;
    return {
      tuition,
      living,
      oneTime: year === 0 ? i.admission + i.equipment : 0,
    };
  });
  const total = yearly.reduce(
    (s, x) => s + x.tuition + x.living + x.oneTime,
    0,
  );
  return {
    yearly,
    total,
    cash: total + i.deposit,
    monthly: total / (i.years * 12),
  };
}
export type RoiInputs = {
  cost: number;
  years: number;
  scholarship: number;
  annual: number;
  growth: number;
  search: number;
  expenses: number;
  horizon: number;
  alternativeCost: number;
  alternativeYears: number;
  alternativeAnnual: number;
  tuitionPortion?: number;
  alternativeGrowth?: number;
  alternativeSearch?: number;
  alternativeExpenses?: number;
};
export function collegeRoi(i: RoiInputs) {
  const investment =
    i.cost -
    (Math.min(i.cost, i.tuitionPortion ?? i.cost) * i.scholarship) / 100;
  const points = Array.from({ length: i.horizon + 1 }, (_, year) => {
    const earnings = (
      annual: number,
      duration: number,
      delay: number,
      growth = i.growth,
      expenses = i.expenses,
    ) => {
      const postStudyMonths = Math.max(0, year * 12 - duration * 12);
      const months = Math.max(0, postStudyMonths - delay);
      return (
        Array.from(
          { length: months },
          (_, m) =>
            (annual * (1 + growth / 100) ** Math.floor(m / 12) -
              expenses * 12) /
            12,
        ).reduce((a, b) => a + b, 0) -
        Math.min(delay, postStudyMonths) * expenses
      );
    };
    return {
      year,
      primary: earnings(i.annual, i.years, i.search) - investment,
      alternative:
        earnings(
          i.alternativeAnnual,
          i.alternativeYears,
          i.alternativeSearch ?? i.search,
          i.alternativeGrowth ?? i.growth,
          i.alternativeExpenses ?? i.expenses,
        ) - i.alternativeCost,
    };
  });
  const incremental = investment - i.alternativeCost;
  const final = points.at(-1)!;
  return {
    points,
    final,
    breakEven: points.find((p) => p.year >= i.years && p.primary >= 0)?.year,
    comparative:
      incremental > 0
        ? ((final.primary - final.alternative) / incremental) * 100
        : null,
  };
}
