import { UNITS, computeArea, computeTotal } from "../utils/calculations";
import { formatINR } from "../utils/format";

export default function RoomTable({
  room,
  rIdx,
  updateItem,
  addItem,
  removeItem,
  removeRoom,
}) {
  return (
    <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 mb-6 border border-gray-100 dark:border-gray-700">
      {/* Room Header */}
      <div className="flex sm:flex-row justify-between items-start sm:items-center gap-4 mb-0 pb-0 dark:border-gray-600">
        <div className="w-full mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-sm transition-colors">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Room Name
          </label>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <input
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
              placeholder="e.g., Living Room, Kitchen, Bedroom"
              value={room.name}
              onChange={(e) =>
                updateItem(rIdx, null, "roomName", e.target.value)
              }
            />

            <button
              onClick={() => removeRoom(rIdx)}
              className="px-4 py-3 bg-red-500 cursor-pointer hover:bg-red-600 text-white font-medium rounded-lg flex items-center justify-center transition-colors whitespace-nowrap sm:w-auto"
              aria-label="Remove room"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 sm:mr-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="hidden sm:inline">Remove</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="p-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Particulars
              </th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Description
              </th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Unit
              </th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Height
              </th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Width
              </th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Qty
              </th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Area
              </th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Rate
              </th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Total
              </th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
            {room.items.map((it, iIdx) => (
              <tr
                key={iIdx}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <td className="p-4">
                  <input
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                    value={it.particular}
                    onChange={(e) =>
                      updateItem(rIdx, iIdx, "particular", e.target.value)
                    }
                  />
                </td>
                <td className="p-4">
                  <input
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                    value={it.desc}
                    onChange={(e) =>
                      updateItem(rIdx, iIdx, "desc", e.target.value)
                    }
                  />
                </td>
                <td className="p-4">
                  <select
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                    value={it.unit}
                    onChange={(e) =>
                      updateItem(rIdx, iIdx, "unit", e.target.value)
                    }
                  >
                    {UNITS.map((u) => (
                      <option key={u.value} value={u.value}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-4">
                  <input
                    type="number"
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                    value={it.height}
                    onChange={(e) =>
                      updateItem(rIdx, iIdx, "height", e.target.value)
                    }
                  />
                </td>
                <td className="p-4">
                  <input
                    type="number"
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                    value={it.width}
                    onChange={(e) =>
                      updateItem(rIdx, iIdx, "width", e.target.value)
                    }
                  />
                </td>
                <td className="p-4">
                  <input
                    type="number"
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                    value={it.qty}
                    onChange={(e) =>
                      updateItem(rIdx, iIdx, "qty", e.target.value)
                    }
                  />
                </td>
                <td className="p-4 text-center font-medium text-blue-600 dark:text-blue-400">
                  {computeArea(it).toFixed(1)}
                </td>
                <td className="p-4">
                  <input
                    type="number"
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                    value={it.rate}
                    onChange={(e) =>
                      updateItem(rIdx, iIdx, "rate", e.target.value)
                    }
                  />
                </td>
                <td className="p-4 text-center font-bold text-green-600 dark:text-green-400">
                  {formatINR(computeTotal(it))}
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => removeItem(rIdx, iIdx)}
                    className="p-2 text-red-500 hover:text-red-700 cursor-pointer dark:hover:text-red-400 transition-colors"
                    title="Remove item"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {room.items.map((it, iIdx) => (
          <div
            key={iIdx}
            className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600"
          >
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Particulars
                </label>
                <input
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                  value={it.particular}
                  onChange={(e) =>
                    updateItem(rIdx, iIdx, "particular", e.target.value)
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Description
                </label>
                <input
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                  value={it.desc}
                  onChange={(e) =>
                    updateItem(rIdx, iIdx, "desc", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Unit
                </label>
                <select
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                  value={it.unit}
                  onChange={(e) =>
                    updateItem(rIdx, iIdx, "unit", e.target.value)
                  }
                >
                  {UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Qty
                </label>
                <input
                  type="number"
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                  value={it.qty}
                  onChange={(e) =>
                    updateItem(rIdx, iIdx, "qty", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Height
                </label>
                <input
                  type="number"
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                  value={it.height}
                  onChange={(e) =>
                    updateItem(rIdx, iIdx, "height", e.target.value)
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Width
                </label>
                <input
                  type="number"
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                  value={it.width}
                  onChange={(e) =>
                    updateItem(rIdx, iIdx, "width", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Area
                </label>
                <div className="px-3 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 bg-gray-100 dark:bg-gray-600 rounded-md">
                  {computeArea(it).toFixed(1)}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Rate
                </label>
                <input
                  type="number"
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm transition-colors"
                  value={it.rate}
                  onChange={(e) =>
                    updateItem(rIdx, iIdx, "rate", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-gray-600">
              <div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  Total:{" "}
                </span>
                <span className="font-bold text-green-600 dark:text-green-400">
                  {formatINR(computeTotal(it))}
                </span>
              </div>
              <button
                onClick={() => removeItem(rIdx, iIdx)}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 cursor-pointer text-white text-sm rounded-md flex items-center transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Item Button */}
      <button
        onClick={() => addItem(rIdx)}
        className="mt-4 px-4 py-2 cursor-pointer bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg flex items-center justify-center transition-colors w-full sm:w-auto"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 mr-2"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
            clipRule="evenodd"
          />
        </svg>
        Add Item
      </button>
    </section>
  );
}
