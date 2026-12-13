import {
  BarChart3,
  TrendingUp,
  Users,
  BedDouble,
  IndianRupee,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";

function Reports() {
  const monthlyRevenue = [
    { month: "Jan", value: 45 },
    { month: "Feb", value: 62 },
    { month: "Mar", value: 58 },
    { month: "Apr", value: 75 },
    { month: "May", value: 68 },
    { month: "Jun", value: 82 },
    { month: "Jul", value: 76 },
    { month: "Aug", value: 91 },
    { month: "Sep", value: 84 },
    { month: "Oct", value: 96 },
    { month: "Nov", value: 88 },
    { month: "Dec", value: 100 },
  ];

  const roomPerformance = [
    {
      room: "Deluxe Room",
      bookings: 86,
      revenue: "₹3,87,000",
      percentage: 86,
    },
    {
      room: "Suite",
      bookings: 72,
      revenue: "₹5,40,000",
      percentage: 72,
    },
    {
      room: "Standard Room",
      bookings: 64,
      revenue: "₹1,60,000",
      percentage: 64,
    },
    {
      room: "Premium Suite",
      bookings: 48,
      revenue: "₹4,32,000",
      percentage: 48,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Reports & Analytics
          </h1>
          <p className="text-slate-500 mt-1">
            Track your hotel's performance and business insights.
          </p>
        </div>

        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold transition">
          Download Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">

        <StatCard
          title="Total Revenue"
          value="₹24.8L"
          change="+18.4%"
          icon={IndianRupee}
        />

        <StatCard
          title="Total Bookings"
          value="1,248"
          change="+12.8%"
          icon={CalendarCheck}
        />

        <StatCard
          title="Occupancy Rate"
          value="78.6%"
          change="+6.2%"
          icon={BedDouble}
        />

        <StatCard
          title="Total Guests"
          value="3,842"
          change="+15.3%"
          icon={Users}
        />

      </div>

      {/* Revenue Chart + Occupancy */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">

        {/* Revenue Chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Revenue Overview
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Monthly revenue performance
              </p>
            </div>

            <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
              <TrendingUp size={18} />
              +18.4%
            </div>
          </div>

          <div className="h-72 flex items-end gap-3 sm:gap-5 border-b border-slate-200">

            {monthlyRevenue.map((item) => (
              <div
                key={item.month}
                className="flex-1 h-full flex flex-col justify-end items-center gap-2"
              >
                <div
                  className="w-full max-w-10 bg-indigo-500 hover:bg-indigo-600 rounded-t-lg transition-all"
                  style={{ height: `${item.value * 2.2}px` }}
                  title={`${item.value}%`}
                ></div>

                <span className="text-xs text-slate-400 mb-2">
                  {item.month}
                </span>
              </div>
            ))}

          </div>
        </div>

        {/* Occupancy */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center">
              <BedDouble className="text-indigo-600" size={22} />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Occupancy Rate
              </h2>
              <p className="text-xs text-slate-400">
                Current hotel occupancy
              </p>
            </div>
          </div>

          <div className="flex justify-center py-5">
            <div className="relative w-44 h-44 rounded-full bg-slate-100 flex items-center justify-center">
              <div className="absolute inset-3 rounded-full border-/[18px] border-indigo-500 border-r-slate-200 border-b-slate-200 rotate-[-35deg]"></div>

              <div className="text-center">
                <p className="text-4xl font-bold text-slate-800">
                  78.6%
                </p>
                <p className="text-sm text-slate-400">
                  Occupied
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 mt-4">

            <StatusRow
              label="Occupied"
              value="68"
              percentage="56.7%"
              dot="bg-indigo-500"
            />

            <StatusRow
              label="Available"
              value="32"
              percentage="26.7%"
              dot="bg-emerald-500"
            />

            <StatusRow
              label="Cleaning"
              value="12"
              percentage="10%"
              dot="bg-orange-500"
            />

            <StatusRow
              label="Maintenance"
              value="8"
              percentage="6.6%"
              dot="bg-red-500"
            />

          </div>
        </div>
      </div>

      {/* Booking Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Booking Statistics
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Reservation status overview
              </p>
            </div>

            <BarChart3 className="text-indigo-600" />
          </div>

          <div className="space-y-5">

            <ProgressRow
              title="Confirmed"
              value="624"
              percentage={78}
            />

            <ProgressRow
              title="Checked In"
              value="286"
              percentage={62}
            />

            <ProgressRow
              title="Pending"
              value="184"
              percentage={42}
            />

            <ProgressRow
              title="Cancelled"
              value="154"
              percentage={30}
            />

          </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Payment Summary
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Current payment status
              </p>
            </div>

            <IndianRupee className="text-indigo-600" />
          </div>

          <div className="grid grid-cols-2 gap-4">

            <PaymentBox
              title="Paid"
              amount="₹18.4L"
              percentage="+21.5%"
            />

            <PaymentBox
              title="Pending"
              amount="₹3.2L"
              percentage="+8.4%"
            />

            <PaymentBox
              title="Refunded"
              amount="₹1.1L"
              percentage="-4.2%"
            />

            <PaymentBox
              title="Failed"
              amount="₹42K"
              percentage="-2.8%"
            />

          </div>
        </div>
      </div>

      {/* Room Performance */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Room Performance
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Performance by room category
            </p>
          </div>

          <button className="flex items-center gap-1 text-indigo-600 text-sm font-semibold">
            View All
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-/[600px]">

            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-4 text-sm text-slate-400 font-medium">
                  Room Type
                </th>

                <th className="text-left py-4 text-sm text-slate-400 font-medium">
                  Bookings
                </th>

                <th className="text-left py-4 text-sm text-slate-400 font-medium">
                  Revenue
                </th>

                <th className="text-left py-4 text-sm text-slate-400 font-medium">
                  Performance
                </th>
              </tr>
            </thead>

            <tbody>

              {roomPerformance.map((room) => (
                <tr
                  key={room.room}
                  className="border-b border-slate-100 last:border-0"
                >

                  <td className="py-5">
                    <p className="font-semibold text-slate-800">
                      {room.room}
                    </p>
                  </td>

                  <td className="py-5 text-slate-600">
                    {room.bookings}
                  </td>

                  <td className="py-5 font-semibold text-slate-700">
                    {room.revenue}
                  </td>

                  <td className="py-5">

                    <div className="flex items-center gap-3">

                      <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-500 rounded-full"
                          style={{
                            width: `${room.percentage}%`,
                          }}
                        ></div>
                      </div>

                      <span className="text-sm font-semibold text-slate-600">
                        {room.percentage}%
                      </span>

                    </div>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function StatCard({
  title,
  value,
  change,
  icon: Icon,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-slate-400">
            {title}
          </p>

          <h3 className="text-2xl font-bold text-slate-800 mt-2">
            {value}
          </h3>

          <p className="text-xs text-emerald-600 font-semibold mt-2">
            {change} from last month
          </p>
        </div>

        <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
          <Icon className="text-indigo-600" size={23} />
        </div>

      </div>
    </div>
  );
}

function StatusRow({
  label,
  value,
  percentage,
  dot,
}) {
  return (
    <div className="flex items-center justify-between">

      <div className="flex items-center gap-2">
        <span className={`w-3 h-3 rounded-full ${dot}`}></span>

        <span className="text-sm text-slate-600">
          {label}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-semibold text-slate-700">
          {value}
        </span>

        <span className="text-xs text-slate-400">
          {percentage}
        </span>
      </div>

    </div>
  );
}

function ProgressRow({
  title,
  value,
  percentage,
}) {
  return (
    <div>

      <div className="flex items-center justify-between mb-2">

        <span className="text-sm font-medium text-slate-600">
          {title}
        </span>

        <span className="text-sm font-semibold text-slate-700">
          {value}
        </span>

      </div>

      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">

        <div
          className="h-full bg-indigo-500 rounded-full"
          style={{
            width: `${percentage}%`,
          }}
        ></div>

      </div>

    </div>
  );
}

function PaymentBox({
  title,
  amount,
  percentage,
}) {
  return (
    <div className="bg-slate-50 rounded-xl p-4">

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <p className="text-xl font-bold text-slate-800 mt-2">
        {amount}
      </p>

      <p className="text-xs text-emerald-600 font-semibold mt-1">
        {percentage}
      </p>

    </div>
  );
}

export default Reports;