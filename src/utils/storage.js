export const loadInvoices = () =>
  JSON.parse(localStorage.getItem("invoices") || "[]");

export const saveInvoices = (arr) =>
  localStorage.setItem("invoices", JSON.stringify(arr.slice(0, 10)));
