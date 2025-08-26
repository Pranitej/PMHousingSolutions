import { useState, forwardRef } from "react";
import { computeTotal, computeArea, UNITS } from "../utils/calculations";
import { formatINR } from "../utils/format";

// ✅ forwardRef lets the parent (History) access the DOM for printing
const InvoiceCard = forwardRef(({ invoice, onDelete }, ref) => {
  const [expanded, setExpanded] = useState(false);

  const total =
    invoice.rooms?.reduce(
      (sum, r) => sum + r.items.reduce((s, it) => s + computeTotal(it), 0),
      0
    ) || 0;

  return (
    <div
      ref={ref} // 👈 this ref is used by react-to-print
      className="bg-white dark:bg-gray-900 shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-2xl p-6 mb-6 border border-gray-100 dark:border-gray-800"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6">
        {/* Customer Info */}
        <div className="flex-1">
          <h2 className="font-bold text-xl lg:text-2xl text-gray-900 dark:text-white mb-3">
            {invoice.customer?.name.toUpperCase() || "Unnamed Customer"}
          </h2>
          <div className="space-y-2">
            <p className="text-sm lg:text-base text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <span className="text-lg">📍</span>
              <span>{invoice.customer?.location || "No address provided"}</span>
            </p>
            <p className="text-sm lg:text-base text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <span className="text-lg">📞</span>
              <span>
                {invoice.customer?.mobile || "No mobile number provided"}
              </span>
            </p>
            <p className="text-sm lg:text-base text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <span className="text-lg">✉️</span>
              <span className="break-all">
                {invoice.customer?.email || "No email provided"}
              </span>
            </p>
          </div>
        </div>

        {/* Invoice Info */}
        <div className="flex flex-row lg:flex-col gap-4 lg:gap-0 justify-between lg:justify-start lg:text-right lg:min-w-[200px]">
          <div>
            <p className="text-xs lg:text-sm text-gray-500 dark:text-gray-500 uppercase tracking-wider font-medium">
              Invoice ID
            </p>
            <p className="text-sm lg:text-base font-mono text-gray-900 dark:text-gray-100 font-semibold">
              {invoice.id}
            </p>
            <p className="text-xs lg:text-sm text-gray-500 dark:text-gray-500 uppercase tracking-wider font-medium mt-3">
              Date
            </p>
            <p className="text-sm lg:text-base text-gray-900 dark:text-gray-100 font-medium">
              {invoice.date}
            </p>
          </div>
          <div className="flex items-end lg:block lg:mt-4">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl px-4 py-2 lg:px-5 lg:py-3 inline-block">
              <p className="text-xs uppercase tracking-wider font-medium mb-1">
                Total Amount
              </p>
              <p className="text-xl lg:text-2xl font-bold">
                {formatINR(total)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 sm:mt-0 mt-5 print:hidden">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex-1 cursor-pointer sm:flex-none px-6 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-xl transition-all duration-200 text-sm lg:text-base"
        >
          {expanded ? "Hide Details" : "View Details"}
        </button>
        <button
          onClick={onDelete}
          className="flex-1 cursor-pointer sm:flex-none px-6 py-2.5 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 font-medium rounded-xl transition-all duration-200 text-sm lg:text-base border border-red-200 dark:border-red-800"
        >
          Delete
        </button>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="mt-6 space-y-8 animate-in slide-in-from-top duration-300">
          {invoice.rooms?.map((room, ri) => (
            <div
              key={ri}
              className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 lg:p-6"
            >
              <h3 className="font-bold text-lg lg:text-xl mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <span className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">
                  {ri + 1}
                </span>
                {room.name || `Room ${ri + 1}`}
              </h3>
              <div className="overflow-x-auto rounded-lg shadow-sm">
                <table className="w-full text-xs lg:text-sm border border-gray-200 dark:border-gray-700 min-w-[600px] rounded-lg overflow-hidden">
                  <thead className="bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900">
                    <tr>
                      <th className="px-3 py-3 lg:px-4 lg:py-3 text-left font-semibold text-gray-700 dark:text-gray-300">
                        Particulars
                      </th>
                      <th className="px-3 py-3 lg:px-4 lg:py-3 text-left font-semibold text-gray-700 dark:text-gray-300">
                        Description
                      </th>
                      <th className="px-3 py-3 lg:px-4 lg:py-3 text-center font-semibold text-gray-700 dark:text-gray-300">
                        Unit
                      </th>
                      <th className="px-3 py-3 lg:px-4 lg:py-3 text-center font-semibold text-gray-700 dark:text-gray-300">
                        Height
                      </th>
                      <th className="px-3 py-3 lg:px-4 lg:py-3 text-center font-semibold text-gray-700 dark:text-gray-300">
                        Width
                      </th>
                      <th className="px-3 py-3 lg:px-4 lg:py-3 text-center font-semibold text-gray-700 dark:text-gray-300">
                        Qty
                      </th>
                      <th className="px-3 py-3 lg:px-4 lg:py-3 text-center font-semibold text-gray-700 dark:text-gray-300">
                        Area
                      </th>
                      <th className="px-3 py-3 lg:px-4 lg:py-3 text-right font-semibold text-gray-700 dark:text-gray-300">
                        Rate
                      </th>
                      <th className="px-3 py-3 lg:px-4 lg:py-3 text-right font-semibold text-gray-700 dark:text-gray-300">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900">
                    {room.items?.map((it, ii) => (
                      <tr
                        key={ii}
                        className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150"
                      >
                        <td className="px-3 py-2 lg:px-4 lg:py-3 text-gray-900 dark:text-gray-100 font-medium">
                          {it.particular}
                        </td>
                        <td className="px-3 py-2 lg:px-4 lg:py-3 text-gray-600 dark:text-gray-400">
                          {it.desc}
                        </td>
                        <td className="px-3 py-2 lg:px-4 lg:py-3 text-center text-gray-700 dark:text-gray-300">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-xs font-medium">
                            {UNITS.find((u) => u.value === it.unit)?.label ||
                              it.unit}
                          </span>
                        </td>
                        <td className="px-3 py-2 lg:px-4 lg:py-3 text-center text-gray-700 dark:text-gray-300">
                          {it.height}
                        </td>
                        <td className="px-3 py-2 lg:px-4 lg:py-3 text-center text-gray-700 dark:text-gray-300">
                          {it.width}
                        </td>
                        <td className="px-3 py-2 lg:px-4 lg:py-3 text-center text-gray-700 dark:text-gray-300 font-medium">
                          {it.qty}
                        </td>
                        <td className="px-3 py-2 lg:px-4 lg:py-3 text-center text-gray-700 dark:text-gray-300">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium">
                            {computeArea(it).toLocaleString("en-IN", {
                              minimumFractionDigits: 1,
                              maximumFractionDigits: 1,
                            })}
                          </span>
                        </td>
                        <td className="px-3 py-2 lg:px-4 lg:py-3 text-right text-gray-700 dark:text-gray-300 font-medium">
                          {formatINR(it.rate)}
                        </td>
                        <td className="px-3 py-2 lg:px-4 lg:py-3 text-right font-bold text-green-600 dark:text-green-400">
                          {formatINR(computeTotal(it))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
});

export default InvoiceCard;
