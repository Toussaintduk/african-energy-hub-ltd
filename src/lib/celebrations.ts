/**
 * Date windows for seasonal features, so they switch on and off without anyone editing the site.
 * Dates are inclusive and use the visitor's local calendar day.
 * Add `?preview-date=2027-01-02` to the page address to see the site as it will look on that day.
 */

type MonthDay = { month: number; day: number };
type YearlyWindow = { from: MonthDay; to: MonthDay };
type FixedWindow = { from: string; to: string };

/** Christmas hat on the logo. Repeats every year and runs across New Year. */
export const CHRISTMAS: YearlyWindow = { from: { month: 12, day: 1 }, to: { month: 1, day: 6 } };

/** New Year greeting card. Repeats every year. */
export const NEW_YEAR: YearlyWindow = { from: { month: 1, day: 1 }, to: { month: 1, day: 10 } };

/** First-anniversary popup and the menu's news button. One-off: change these dates for a new announcement. */
export const ANNIVERSARY: FixedWindow = { from: "2026-12-15", to: "2027-01-24" };

const parseDay = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const getToday = () => {
  const preview = new URLSearchParams(window.location.search).get("preview-date");
  if (preview && /^\d{4}-\d{2}-\d{2}$/.test(preview)) return parseDay(preview);
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

const monthDayValue = ({ month, day }: MonthDay) => month * 100 + day;

export const isInYearlyWindow = (window: YearlyWindow, date = getToday()) => {
  const today = monthDayValue({ month: date.getMonth() + 1, day: date.getDate() });
  const from = monthDayValue(window.from);
  const to = monthDayValue(window.to);
  return from <= to ? today >= from && today <= to : today >= from || today <= to;
};

export const isInFixedWindow = (window: FixedWindow, date = getToday()) =>
  date >= parseDay(window.from) && date <= parseDay(window.to);

/** Event the menu's news button sends to open the anniversary popup. */
export const OPEN_NEWS_EVENT = "aeh:open-news";
