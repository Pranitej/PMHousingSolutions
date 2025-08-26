import { useMemo, useState } from "react";
import Header from "../components/Header";
import RoomTable from "../components/RoomTable";
import { emptyCustomer, emptyRoom } from "../utils/calculations";
import { formatINR } from "../utils/format";
import { loadInvoices, saveInvoices } from "../utils/storage";
import { makeId } from "../utils/format";
import { useNavigate } from "react-router-dom";
import { computeTotal } from "../utils/calculations";

export default function Builder() {
  const [customer, setCustomer] = useState(emptyCustomer());
  const [rooms, setRooms] = useState([emptyRoom()]);
  const [invoices, setInvoices] = useState(loadInvoices());
  const navigate = useNavigate();

  function updateItem(rIdx, iIdx, field, value) {
    setRooms((prev) => {
      const copy = structuredClone(prev);
      if (iIdx === null && field === "roomName") {
        copy[rIdx].name = value;
      } else {
        copy[rIdx].items[iIdx][field] = value;
      }
      return copy;
    });
  }
  const addRoom = () => setRooms([...rooms, emptyRoom()]);
  const removeRoom = (rIdx) => setRooms(rooms.filter((_, i) => i !== rIdx));
  const addItem = (rIdx) => {
    const newRooms = [...rooms];
    newRooms[rIdx].items.push({});
    setRooms(newRooms);
  };
  const removeItem = (rIdx, iIdx) => {
    const newRooms = [...rooms];
    newRooms[rIdx].items.splice(iIdx, 1);
    setRooms(newRooms);
  };

  const grandTotal = useMemo(
    () =>
      rooms.reduce(
        (sum, r) => sum + r.items.reduce((s, it) => s + computeTotal(it), 0),
        0
      ),
    [rooms]
  );

  const saveInvoice = (printAfter = false) => {
    const invoice = {
      id: makeId(),
      customer,
      rooms,
      date: new Date().toISOString().slice(0, 10),
    };

    const updated = [invoice, ...invoices].slice(0, 10);
    setInvoices(updated);
    saveInvoices(updated);

    // reset form
    setCustomer(emptyCustomer());
    setRooms([emptyRoom()]);

    alert("Invoice saved successfully!");

    if (printAfter) window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 pb-10">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            PM Housing Solutions
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Fill in customer details and add items to generate your invoice
          </p>
        </div>

        {/* customer info */}
        <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 mb-8 border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Customer Information
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Customer Name
              </label>
              <input
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                placeholder="Enter customer name"
                value={customer.name}
                onChange={(e) =>
                  setCustomer({ ...customer, name: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Site Location
              </label>
              <input
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                placeholder="Enter site location"
                value={customer.location}
                onChange={(e) =>
                  setCustomer({ ...customer, location: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Mobile Number
              </label>
              <input
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                placeholder="Enter mobile number"
                value={customer.mobile}
                onChange={(e) =>
                  setCustomer({ ...customer, mobile: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email Address
              </label>
              <input
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                placeholder="Enter email address"
                value={customer.email}
                onChange={(e) =>
                  setCustomer({ ...customer, email: e.target.value })
                }
              />
            </div>
          </div>
        </section>

        {/* rooms */}
        <div className="space-y-6 mb-8">
          {rooms.map((room, i) => (
            <RoomTable
              key={i}
              room={room}
              rIdx={i}
              updateItem={updateItem}
              addItem={addItem}
              removeItem={removeItem}
              removeRoom={removeRoom}
            />
          ))}
        </div>

        {/* Add Room Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={addRoom}
            className="flex items-center cursor-pointer justify-center px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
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
            Add Another Room
          </button>
        </div>

        {/* Grand Total */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 mb-8 border border-gray-100 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-4 sm:mb-0">
              Invoice Total
            </div>
            <div className="text-3xl font-bold text-green-500 dark:text-green-500">
              {formatINR(grandTotal)}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => saveInvoice(false)}
            className="flex-1 sm:flex-none cursor-pointer px-8 py-3.5 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Save Invoice
          </button>
          <button
            onClick={() => navigate("/history")}
            className="flex-1 sm:flex-none cursor-pointer px-8 py-3.5 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg border border-gray-300 dark:border-gray-600 transition-all duration-200 flex items-center justify-center"
          >
            View History
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
