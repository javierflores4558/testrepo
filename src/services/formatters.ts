export const normalizeAmountInput = (value: string) => {
  const cleanedValue = value.replace(/,/g, '').trim();

  if (!cleanedValue) {
    return '';
  }

  const numericValue = Number(cleanedValue);

  if (Number.isNaN(numericValue)) {
    return value;
  }

  return new Intl.NumberFormat('en-US').format(numericValue);
};

export const parseAmountInput = (value: string) => {
  const numericValue = Number(value.replace(/,/g, ''));
  return Number.isNaN(numericValue) ? 0 : numericValue;
};

export const parseDiscountInput = (value: string) => {
  const numericValue = Number(value.replace(/,/g, ''));
  return Number.isNaN(numericValue) ? 0 : numericValue;
};

export const formatFeatureNumber = (value: number | string) =>
  new Intl.NumberFormat('en-US').format(Number(value));