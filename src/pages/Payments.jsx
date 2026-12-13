import { useState } from "react";
import {
  CreditCard,
  Receipt,
  Search,
  CheckCircle,
  Clock,
  IndianRupee,
  Printer,
} from "lucide-react";

const initialPayments = [
  {
    id: "PAY-1001",
    guest: "Rahul Sharma",
    room: "102",
    reservation: "RES-1001",
    checkIn: "2026-09-10",
    checkOut: "2026-09-12",
    nights: 2,
    roomCharge: 9000,
    tax: 900,
    total: 9900,
    method: "Card",
    status: "Paid",
  },
  {
    id: "PAY-1002",
    guest: "Priya Singh",
    room: "103",
    reservation: "RES-1002",
    checkIn: "2026-09-11",
    checkOut: "2026-09-14",
    nights: 3,
    roomCharge: 22500,
    tax: 2250,
    total: 24750,
    method: "UPI",
    status: "Pending",
  },
  {
    id: "PAY-1003",
    guest: "Aman Verma",
    room: "101",
    reservation: "RES-1003",
    checkIn: "2026-09-10",
    checkOut: "2026-09-11",
    nights: 1,
    roomCharge: 2500,
    tax: 250,
    total: 2750,
    method: "Cash",
    status: "Paid",
  },
];

function Payments() {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState("");
  const [selectedPayment, setSelectedPayment] = useState(null);

  const filteredPayments = payments.filter(
    (payment) =>
      payment.guest.toLowerCase().includes(search.toLowerCase()) ||
      payment.room.toLowerCase().includes(search.toLowerCase()) ||
      payment.id.toLowerCase().includes(search.toLowerCase())
  );

  const markAsPaid = (id) => {
    setPayments((prev) =>
      prev.map((payment) =>
        payment.id === id
          ? {
              ...payment,
              status: "Paid",
              method: "UPI",
            }
          : payment
      )
    );
  };

  const totalRevenue = payments
    .filter((payment) => payment.status === "Paid")
    .reduce((sum, payment) => sum + payment.total, 0);

  const pendingAmount = payments
    .filter((payment) => payment.status === "Pending")
    .reduce((sum, payment) => sum + payment.total, 0);

  const totalBills = payments.length;

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Payments & Billing
          </h1>

          <p className="text-slate-500 mt-1">
            Manage hotel payments, invoices and guest bills
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl shadow-sm border">
          <CreditCard size={20} className="text-violet-600" />
          <span className="font-semibold text-slate-700">
            Payment Center
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        <div className="bg-white rounded-2xl p-5 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Total Revenue
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-2">
                ₹{totalRevenue.toLocaleString()}
              </h2>
            </div>

            <div className="p-3 rounded-xl bg-green-100">
              <IndianRupee className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Pending Amount
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-2">
                ₹{pendingAmount.toLocaleString()}
              </h2>
            </div>

            <div className="p-3 rounded-xl bg-orange-100">
              <Clock className="text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Total Bills
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-2">
                {totalBills}
              </h2>
            </div>

            <div className="p-3 rounded-xl bg-blue-100">
              <Receipt className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Paid Bills
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-2">
                {payments.filter(
                  (payment) => payment.status === "Paid"
                ).length}
              </h2>
            </div>

            <div className="p-3 rounded-xl bg-violet-100">
              <CheckCircle className="text-violet-600" />
            </div>
          </div>
        </div>

      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border">
        <div className="relative max-w-md">
          <Search
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search guest, room or payment ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-400"
          />
        </div>
      </div>

      {/* Payment Table */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

        <div className="p-5 border-b">
          <h2 className="text-xl font-bold text-slate-800">
            Payment Records
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            All guest billing transactions
          </p>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-50">
              <tr>
                <th className="text-left px-5 py-4 text-sm font-semibold text-slate-600">
                  Payment ID
                </th>

                <th className="text-left px-5 py-4 text-sm font-semibold text-slate-600">
                  Guest
                </th>

                <th className="text-left px-5 py-4 text-sm font-semibold text-slate-600">
                  Room
                </th>

                <th className="text-left px-5 py-4 text-sm font-semibold text-slate-600">
                  Nights
                </th>

                <th className="text-left px-5 py-4 text-sm font-semibold text-slate-600">
                  Amount
                </th>

                <th className="text-left px-5 py-4 text-sm font-semibold text-slate-600">
                  Method
                </th>

                <th className="text-left px-5 py-4 text-sm font-semibold text-slate-600">
                  Status
                </th>

                <th className="text-left px-5 py-4 text-sm font-semibold text-slate-600">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>

              {filteredPayments.map((payment) => (

                <tr
                  key={payment.id}
                  className="border-t hover:bg-slate-50"
                >

                  <td className="px-5 py-4">
                    <span className="font-semibold text-violet-600">
                      {payment.id}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      {payment.guest}
                    </p>

                    <p className="text-xs text-slate-400">
                      {payment.reservation}
                    </p>
                  </td>

                  <td className="px-5 py-4 font-medium">
                    Room {payment.room}
                  </td>

                  <td className="px-5 py-4">
                    {payment.nights}
                  </td>

                  <td className="px-5 py-4 font-bold">
                    ₹{payment.total.toLocaleString()}
                  </td>

                  <td className="px-5 py-4">
                    {payment.method}
                  </td>

                  <td className="px-5 py-4">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        payment.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {payment.status}
                    </span>

                  </td>

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      <button
                        onClick={() =>
                          setSelectedPayment(payment)
                        }
                        className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200"
                        title="View Bill"
                      >
                        <Receipt size={17} />
                      </button>

                      {payment.status === "Pending" && (
                        <button
                          onClick={() =>
                            markAsPaid(payment.id)
                          }
                          className="px-3 py-2 rounded-lg bg-green-600 text-white text-sm hover:bg-green-700"
                        >
                          Mark Paid
                        </button>
                      )}

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Empty State */}
      {filteredPayments.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center border">
          <Receipt
            size={45}
            className="mx-auto text-slate-300"
          />

          <h3 className="mt-3 font-semibold text-slate-700">
            No payments found
          </h3>

          <p className="text-sm text-slate-400 mt-1">
            Try searching with another guest or room.
          </p>
        </div>
      )}

      {/* Bill Modal */}
      {selectedPayment && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">

            {/* Invoice Header */}
            <div className="p-6 border-b flex items-center justify-between">

              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  StaySphere
                </h2>

                <p className="text-sm text-slate-500">
                  Hotel Invoice
                </p>
              </div>

              <Receipt
                size={35}
                className="text-violet-600"
              />

            </div>

            {/* Guest */}
            <div className="p-6 space-y-5">

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <p className="text-xs text-slate-400">
                    Guest
                  </p>

                  <p className="font-semibold">
                    {selectedPayment.guest}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Room
                  </p>

                  <p className="font-semibold">
                    {selectedPayment.room}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Check In
                  </p>

                  <p className="font-semibold">
                    {selectedPayment.checkIn}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Check Out
                  </p>

                  <p className="font-semibold">
                    {selectedPayment.checkOut}
                  </p>
                </div>

              </div>

              {/* Charges */}
              <div className="border-t border-b py-4 space-y-3">

                <div className="flex justify-between">
                  <span className="text-slate-500">
                    Room Charges
                  </span>

                  <span>
                    ₹{selectedPayment.roomCharge.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">
                    Tax
                  </span>

                  <span>
                    ₹{selectedPayment.tax.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between text-lg font-bold pt-2">
                  <span>Total</span>

                  <span className="text-violet-600">
                    ₹{selectedPayment.total.toLocaleString()}
                  </span>
                </div>

              </div>

              {/* Payment Status */}
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-xs text-slate-400">
                    Payment Method
                  </p>

                  <p className="font-semibold">
                    {selectedPayment.method}
                  </p>
                </div>

                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    selectedPayment.status === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {selectedPayment.status}
                </span>

              </div>

            </div>

            {/* Buttons */}
            <div className="p-5 border-t flex justify-end gap-3">

              <button
                onClick={() => setSelectedPayment(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50"
              >
                Close
              </button>

              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl bg-violet-600 text-white hover:bg-violet-700 flex items-center gap-2"
              >
                <Printer size={17} />
                Print Invoice
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Payments;