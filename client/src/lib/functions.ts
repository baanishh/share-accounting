export const formatNumber = (value: string | number) => {
  return new Intl.NumberFormat("en-IN").format(Number(value));
};

export const formatPercentage = (value: string | number) => {
  return `${value}%`;
};

export const formatCurrency = (value: string | number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(Number(value));
};

export const formatAmount = (n: number) =>
  n.toLocaleString("en-AE", { minimumFractionDigits: 2 });
