const intl = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
});

export default function useCurrency(price) {
  return priceConverter;
}

export const priceConverter = (price) => intl.format(price);
