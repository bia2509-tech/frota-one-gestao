export type DailyStatus = "T" | "D" | "M" | "AB";
export type DailyEntry = {
  entryDate: string;
  status: DailyStatus;
  maintenanceOrderId: string | null;
  orderNumber?: string | null;
};

const dayMs = 86_400_000;
const utc = (date: string) => Date.parse(`${date}T00:00:00Z`);
const consecutive = (a: string, b: string) => utc(b) - utc(a) === dayMs;

export function calculateAppropriation(
  entries: DailyEntry[],
  referenceMonth: string,
  monthlyRentCents: number,
  periodStart = `${referenceMonth}-01`,
  periodEnd = new Date(Date.UTC(Number(referenceMonth.slice(0, 4)), Number(referenceMonth.slice(5, 7)), 0)).toISOString().slice(0, 10),
  maintenanceGraceDays = 1,
) {
  const [year, month] = referenceMonth.split("-").map(Number);
  const calendarDays = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const commercialAdjustmentDays = Math.max(0, 30 - calendarDays);
  const dailyValueCents = Math.round(monthlyRentCents / 30);
  const sorted = [...entries].sort((a, b) =>
    a.entryDate.localeCompare(b.entryDate),
  );
  const mEntries = sorted.filter((e) => e.status === "M");
  const occurrences: DailyEntry[][] = [];
  for (const entry of mEntries) {
    const last = occurrences.at(-1);
    const previous = last?.at(-1);
    if (
      last &&
      previous &&
      consecutive(previous.entryDate, entry.entryDate)
    )
      last.push(entry);
    else occurrences.push([entry]);
  }
  const inMonth = (date: string) => date >= periodStart && date <= periodEnd;
  const financialDay = (date: string) => Number(date.slice(8, 10)) <= 30;
  const monthEntries = sorted.filter((e) => inMonth(e.entryDate));
  const counts = { T: 0, D: 0, M: 0, AB: 0 };
  for (const e of monthEntries) counts[e.status]++;

  const totalMaintenanceEligibleDays = monthEntries.filter(
    (e) => e.status === "M" && financialDay(e.entryDate),
  ).length;
  const totalAbonoEligibleDays = monthEntries.filter(
    (e) => e.status === "AB" && financialDay(e.entryDate),
  ).length;
  const isMonthMaintenanceDiscounted = (totalMaintenanceEligibleDays + totalAbonoEligibleDays) > maintenanceGraceDays;

  const occurrenceReport = occurrences
    .map((group) => {
      const daysInMonth = group.filter((e) => inMonth(e.entryDate));
      const eligibleDays = daysInMonth.filter((e) =>
        financialDay(e.entryDate),
      ).length;
      return {
        maintenanceOrderId: group.find((e) => e.maintenanceOrderId)?.maintenanceOrderId || null,
      orderNumber: group.find((e) => e.orderNumber || (e as any).maintenanceOrderNumber)?.orderNumber || group.find((e) => (e as any).maintenanceOrderNumber)?.maintenanceOrderNumber || null,
        startDate: group[0].entryDate,
        endDate: group.at(-1)!.entryDate,
        realDays: group.length,
        daysInReferenceMonth: daysInMonth.length,
        toleranceDays: isMonthMaintenanceDiscounted ? 0 : eligibleDays,
        discountedDays: isMonthMaintenanceDiscounted ? eligibleDays : 0,
        discountCents: isMonthMaintenanceDiscounted ? Math.round((monthlyRentCents * eligibleDays) / 30) : 0,
      };
    })
    .filter((o) => o.daysInReferenceMonth > 0);

  const discountedDays = isMonthMaintenanceDiscounted ? totalMaintenanceEligibleDays : 0;
  const toleranceDays = isMonthMaintenanceDiscounted ? 0 : totalMaintenanceEligibleDays;
  const day31Entries = monthEntries.filter(
    (e) => !financialDay(e.entryDate),
  ).length;
  const discountCents = Math.round((monthlyRentCents * discountedDays) / 30);

  const validDailyStatuses = new Set<DailyStatus>(["T", "D", "M", "AB"]);
  const recordedDays = new Set(monthEntries
    .filter((entry) => validDailyStatuses.has(entry.status) && financialDay(entry.entryDate))
    .map((entry) => entry.entryDate)).size;
  const februaryAdjustment = month === 2 && recordedDays >= calendarDays ? commercialAdjustmentDays : 0;
  const paidDays = Math.min(30, Math.max(0, recordedDays + februaryAdjustment - discountedDays));
  return {
    referenceMonth,
    calendarDays,
    commercialDays: 30,
    commercialAdjustmentDays,
    day31Entries,
    counts,
    maintenanceDaysReal: counts.M,
    maintenanceDaysFinancial: totalMaintenanceEligibleDays,
    maintenanceGraceDays,
    maintenanceDiscountStartsOnDay: maintenanceGraceDays + 1,
    toleranceDays,
    discountedDays,
    paidDays,
    dailyValueCents,
    monthlyRentCents,
    discountCents,
    payableCents: paidDays >= 30 ? monthlyRentCents : Math.min(monthlyRentCents, Math.round((monthlyRentCents * paidDays) / 30)),
    occurrences: occurrenceReport,
  };
}
