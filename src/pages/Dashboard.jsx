import {
  BedDouble,
  CalendarCheck,
  Users,
  IndianRupee,
  TrendingUp,
  ArrowUpRight,
  Clock,
} from "lucide-react";

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* Page Heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-1">
          Welcome back, Admin. Here's what's happening today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Total Rooms"
          value="120"
          change="+8.2%"
          icon={<BedDouble size={24} />}
          iconBg="bg-indigo-100"
          iconColor="text-indigo-600"
        />

        <StatCard
          title="Today's Bookings"
          value="48"
          change="+12.5%"
          icon={<CalendarCheck size={24} />}
          iconBg="bg-blue-100"
          iconColor="text-blue-600"
        />

        <StatCard
          title="Total Guests"
          value="286"
          change="+6.4%"
          icon={<Users size={24} />}
          iconBg="bg-emerald-100"
          iconColor="text-emerald-600"
        />

        <StatCard
          title="Total Revenue"
          value="₹2.48L"
          change="+15.8%"
          icon={<IndianRupee size={24} />}
          iconBg="bg-orange-100"
          iconColor="text-orange-600"
        />

      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-6">

        {/* Revenue */}
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-200">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Revenue Overview
              </h2>

              <p className="text-sm text-slate-400">
                Monthly revenue performance
              </p>
            </div>

            <select className="border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
              <option>2026</option>
              <option>2025</option>
            </select>

          </div>

          {/* Chart */}
          <div className="h-64 flex items-end justify-between gap-3 border-b border-slate-200">

            <RevenueBar month="Jan" height="45%" value="1.2L" />
            <RevenueBar month="Feb" height="55%" value="1.5L" />
            <RevenueBar month="Mar" height="48%" value="1.3L" />
            <RevenueBar month="Apr" height="65%" value="1.8L" />
            <RevenueBar month="May" height="58%" value="1.6L" />
            <RevenueBar month="Jun" height="72%" value="2.0L" />
            <RevenueBar month="Jul" height="68%" value="1.9L" />
            <RevenueBar month="Aug" height="82%" value="2.2L" />
            <RevenueBar month="Sep" height="90%" value="2.48L" />

          </div>

        </div>

        {/* Room Status */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Room Status
              </h2>

              <p className="text-sm text-slate-400">
                Current room availability
              </p>
            </div>

            <BedDouble
              size={22}
              className="text-indigo-500"
            />

          </div>

          <RoomStatus
            name="Available"
            count="32"
            percent="27%"
            bg="bg-emerald-500"
            text="text-emerald-600"
          />

          <RoomStatus
            name="Occupied"
            count="68"
            percent="57%"
            bg="bg-blue-500"
            text="text-blue-600"
          />

          <RoomStatus
            name="Cleaning"
            count="12"
            percent="10%"
            bg="bg-orange-500"
            text="text-orange-600"
          />

          <RoomStatus
            name="Maintenance"
            count="8"
            percent="6%"
            bg="bg-red-500"
            text="text-red-600"
          />

        </div>

      </div>

      {/* Bottom Section */}
      <div className="bg-white rounded-2xl mt-6 shadow-sm border border-slate-200 overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Recent Reservations
            </h2>

            <p className="text-sm text-slate-400">
              Latest hotel bookings
            </p>
          </div>

          <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">
            View All
          </button>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="bg-slate-50 text-left">

                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">
                  Guest
                </th>

                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">
                  Room
                </th>

                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">
                  Check In
                </th>

                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">
                  Check Out
                </th>

                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">
                  Status
                </th>

              </tr>
            </thead>

            <tbody>

              <BookingRow
                guest="Rahul Sharma"
                room="Deluxe 204"
                checkIn="09 Sep 2026"
                checkOut="12 Sep 2026"
                status="Confirmed"
              />

              <BookingRow
                guest="Priya Singh"
                room="Suite 301"
                checkIn="09 Sep 2026"
                checkOut="14 Sep 2026"
                status="Checked In"
              />

              <BookingRow
                guest="Aman Verma"
                room="Standard 108"
                checkIn="10 Sep 2026"
                checkOut="11 Sep 2026"
                status="Pending"
              />

              <BookingRow
                guest="Neha Gupta"
                room="Premium 402"
                checkIn="10 Sep 2026"
                checkOut="15 Sep 2026"
                status="Confirmed"
              />

            </tbody>

          </table>

        </div>

      </div>

      {/* Activity */}
      <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm border border-slate-200">

        <div className="flex items-center gap-2 mb-5">

          <Clock
            size={20}
            className="text-indigo-500"
          />

          <h2 className="text-lg font-bold text-slate-800">
            Recent Activity
          </h2>

        </div>

        <div className="space-y-4">

          <Activity
            text="New booking received from Rahul Sharma"
            time="10 minutes ago"
          />

          <Activity
            text="Room 204 has been checked in"
            time="25 minutes ago"
          />

          <Activity
            text="Room 103 cleaning completed"
            time="42 minutes ago"
          />

          <Activity
            text="Payment of ₹7,500 received"
            time="1 hour ago"
          />

        </div>

      </div>

    </div>
  );
}


/* =========================
   STAT CARD
========================= */

function StatCard({
  title,
  value,
  change,
  icon,
  iconBg,
  iconColor,
}) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-lg transition">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm text-slate-400">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            {value}
          </h2>

        </div>

        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg} ${iconColor}`}>
          {icon}
        </div>

      </div>

      <div className="flex items-center gap-1 mt-4">

        <TrendingUp
          size={15}
          className="text-emerald-500"
        />

        <span className="text-sm font-semibold text-emerald-500">
          {change}
        </span>

        <span className="text-xs text-slate-400">
          from last month
        </span>

      </div>

    </div>
  );
}


/* =========================
   REVENUE BAR
========================= */

function RevenueBar({ month, height, value }) {
  return (
    <div className="h-full flex-1 flex flex-col justify-end items-center gap-2">

      <span className="text-xs text-slate-400">
        ₹{value}
      </span>

      <div
        className="w-full max-w-10 bg-indigo-500 rounded-t-lg hover:bg-indigo-600 transition"
        style={{ height }}
      ></div>

      <span className="text-xs text-slate-400">
        {month}
      </span>

    </div>
  );
}


/* =========================
   ROOM STATUS
========================= */

function RoomStatus({
  name,
  count,
  percent,
  bg,
  text,
}) {
  return (
    <div className="mb-5">

      <div className="flex justify-between mb-2">

        <div className="flex items-center gap-2">

          <span className={`w-2.5 h-2.5 rounded-full ${bg}`}></span>

          <span className="text-sm font-medium text-slate-600">
            {name}
          </span>

        </div>

        <div className="flex items-center gap-2">

          <span className={`text-sm font-bold ${text}`}>
            {count}
          </span>

          <span className="text-xs text-slate-400">
            ({percent})
          </span>

        </div>

      </div>

      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">

        <div
          className={`h-full rounded-full ${bg}`}
          style={{ width: percent }}
        ></div>

      </div>

    </div>
  );
}


/* =========================
   BOOKING ROW
========================= */

function BookingRow({
  guest,
  room,
  checkIn,
  checkOut,
  status,
}) {

  const statusClass = {
    Confirmed: "bg-emerald-100 text-emerald-600",
    "Checked In": "bg-blue-100 text-blue-600",
    Pending: "bg-orange-100 text-orange-600",
  };

  return (
    <tr className="border-t border-slate-100 hover:bg-slate-50">

      <td className="px-6 py-4">

        <div className="flex items-center gap-3">

          <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            {guest.charAt(0)}
          </div>

          <span className="text-sm font-semibold text-slate-700">
            {guest}
          </span>

        </div>

      </td>

      <td className="px-6 py-4 text-sm text-slate-500">
        {room}
      </td>

      <td className="px-6 py-4 text-sm text-slate-500">
        {checkIn}
      </td>

      <td className="px-6 py-4 text-sm text-slate-500">
        {checkOut}
      </td>

      <td className="px-6 py-4">

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClass[status]}`}
        >
          {status}
        </span>

      </td>

    </tr>
  );
}


/* =========================
   ACTIVITY
========================= */

function Activity({ text, time }) {
  return (
    <div className="flex items-center gap-4">

      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>

      <div className="flex-1">

        <p className="text-sm font-medium text-slate-700">
          {text}
        </p>

        <p className="text-xs text-slate-400 mt-1">
          {time}
        </p>

      </div>

      <ArrowUpRight
        size={17}
        className="text-slate-300"
      />

    </div>
  );
}

export default Dashboard;