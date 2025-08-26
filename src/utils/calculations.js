export const UNITS = [
  { value: "sqft", label: "Sqft (ft²)" },
  { value: "sqyd", label: "Sqyd (yd²)" },
  { value: "sqm", label: "Sqm (m²)" },
  { value: "rft", label: "Running ft" },
  { value: "rm", label: "Running m" },
  { value: "nos", label: "Count (Nos)" },
];

export function computeArea(item) {
  const h = parseFloat(item.height) || 0;
  const w = parseFloat(item.width) || 0;
  const qty = parseFloat(item.qty) || 0;
  switch (item.unit) {
    case "nos":
      return qty;
    case "rft":
    case "rm":
      return h; // treat height as length
    default:
      return h * w; // sqft/sqyd/sqm
  }
}

export function computeTotal(item) {
  const area = computeArea(item);
  const rate = parseFloat(item.rate) || 0;
  return area * rate;
}

export const emptyCustomer = () => ({
  name: "",
  location: "",
  date: new Date().toISOString().slice(0, 10),
  mobile: "",
  email: "",
});

export const emptyItem = () => ({
  particular: "",
  desc: "",
  unit: "sqft",
  height: "",
  width: "",
  qty: "",
  rate: "",
  area: 0,
  total: 0,
});

export const emptyRoom = () => ({ name: "", items: [emptyItem()] });
