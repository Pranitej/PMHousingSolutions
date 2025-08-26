import { useState, useMemo } from "react";
import Header from "../components/Header";
import { loadInvoices, saveInvoices } from "../utils/storage";
import InvoiceCard from "../components/InvoiceCard";

export default function History() {
  const [invoices, setInvoices] = useState(loadInvoices());
  const [q, setQ] = useState("");

  function remove(i) {
    const updated = invoices.filter((_, idx) => idx !== i);
    setInvoices(updated);
    saveInvoices(updated);
  }

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return invoices;
    return invoices.filter((inv) =>
      [
        inv.id,
        inv.customer?.name,
        inv.customer?.mobile,
        inv.customer?.email,
        inv.date,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(t))
    );
  }, [q, invoices]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 pb-10">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            Invoice History
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            View and manage all your past invoices
          </p>
        </div>

        {/* Search and Actions */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 mb-8 border border-gray-100 dark:border-gray-700">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Search Invoices
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-gray-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <input
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                  placeholder="Search by customer name, ID, date, mobile or email..."
                  value={q}
                  type="search"
                  onChange={(e) => setQ(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        {filtered.length > 0 && (
          <div className="mb-4 flex justify-between items-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing {filtered.length} invoice
              {filtered.length !== 1 ? "s" : ""}
              {q && (
                <span>
                  {" "}
                  for "<strong>{q}</strong>"
                </span>
              )}
            </p>
          </div>
        )}

        {/* Invoices List */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 text-center border border-gray-100 dark:border-gray-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-16 w-16 mx-auto text-gray-400 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                {q ? "No invoices found" : "No invoices yet"}
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                {q
                  ? "Try adjusting your search terms"
                  : "Create your first invoice to get started"}
              </p>
            </div>
          ) : (
            filtered.map((inv, i) => (
              <InvoiceCard
                key={inv.id}
                invoice={inv}
                onDelete={() => remove(i)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
