import { CURRENCY_CODE, CURRENCY_LOCALE } from './pricing';

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat(CURRENCY_LOCALE, {
    style: 'currency',
    currency: CURRENCY_CODE,
    maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);

export const formatShortDate = (dateValue: string) =>
  new Intl.DateTimeFormat(CURRENCY_LOCALE, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateValue));

export const formatNumber = (value: number) => new Intl.NumberFormat(CURRENCY_LOCALE).format(value);
