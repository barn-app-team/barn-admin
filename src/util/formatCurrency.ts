const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
});

function formatCurrency(amount: number): string {
  return nairaFormatter.format(amount);
}

export default formatCurrency;
