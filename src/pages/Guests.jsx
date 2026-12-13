import { useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  Star,
  UserPlus,
  MoreVertical,
  X,
  Mail,
  Phone,
  BedDouble,
  CalendarDays,
  MapPin,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";

function Guests() {
  const [guests, setGuests] = useState([
    {
      id: "G-1001",
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "+91 98765 43210",
      nationality: "Indian",
      room: "204",
      checkIn: "09 Sep 2026",
      checkOut: "12 Sep 2026",
      status: "Active",
      type: "Regular",
    },
    {
      id: "G-1002",
      name: "Priya Singh",
      email: "priya@gmail.com",
      phone: "+91 98765 12345",
      nationality: "Indian",
      room: "301",
      checkIn: "09 Sep 2026",
      checkOut: "14 Sep 2026",
      status: "Active",
      type: "VIP",
    },
    {
      id: "G-1003",
      name: "Aman Verma",
      email: "aman@gmail.com",
      phone: "+91 99887 66554",
      nationality: "Indian",
      room: "108",
      checkIn: "10 Sep 2026",
      checkOut: "11 Sep 2026",
      status: "Active",
      type: "Regular",
    },
    {
      id: "G-1004",
      name: "Neha Gupta",
      email: "neha@gmail.com",
      phone: "+91 98700 11223",
      nationality: "Indian",
      room: "402",
      checkIn: "10 Sep 2026",
      checkOut: "15 Sep 2026",
      status: "Active",
      type: "VIP",
    },
    {
      id: "G-1005",
      name: "Arjun Mehta",
      email: "arjun@gmail.com",
      phone: "+91 91234 56789",
      nationality: "Indian",
      room: "202",
      checkIn: "05 Sep 2026",
      checkOut: "07 Sep 2026",
      status: "Checked Out",
      type: "Regular",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    nationality: "",
    room: "",
    checkIn: "",
    checkOut: "",
    status: "Active",
    type: "Regular",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newGuest = {
      id: `G-${1001 + guests.length}`,
      ...formData,
    };

    setGuests([newGuest, ...guests]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      nationality: "",
      room: "",
      checkIn: "",
      checkOut: "",
      status: "Active",
      type: "Regular",
    });

    setShowForm(false);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this guest?"
    );

    if (confirmDelete) {
      setGuests(guests.filter((guest) => guest.id !== id));
    }
  };

  const viewGuest = (guest) => {
    setSelectedGuest(guest);
    setShowDetails(true);
  };

  const filteredGuests = guests.filter((guest) => {
    const value = search.toLowerCase();

    return (
      guest.name.toLowerCase().includes(value) ||
      guest.email.toLowerCase().includes(value) ||
      guest.phone.toLowerCase().includes(value) ||
      guest.room.toLowerCase().includes(value)
    );
  });

  const totalGuests = guests.length;

  const activeGuests = guests.filter(
    (guest) => guest.status === "Active"
  ).length;

  const vipGuests = guests.filter(
    (guest) => guest.type === "VIP"
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Guests Management
          </h1>

          <p className="text-slate-500 mt-1">
            Manage hotel guests and their stay information
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold transition"
        >
          <Plus size={20} />
          Add Guest
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">

        <SummaryCard
          title="Total Guests"
          value={totalGuests}
          icon={<Users size={22} />}
          iconBg="bg-indigo-100"
          iconColor="text-indigo-600"
        />

        <SummaryCard
          title="Active Guests"
          value={activeGuests}
          icon={<UserCheck size={22} />}
          iconBg="bg-emerald-100"
          iconColor="text-emerald-600"
        />

        <SummaryCard
          title="VIP Guests"
          value={vipGuests}
          icon={<Star size={22} />}
          iconBg="bg-amber-100"
          iconColor="text-amber-600"
        />

        <SummaryCard
          title="New Guests"
          value="12"
          icon={<UserPlus size={22} />}
          iconBg="bg-purple-100"
          iconColor="text-purple-600"
        />

      </div>

      {/* Search */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6">

        <div className="flex flex-col md:flex-row gap-4">

          <div className="flex items-center gap-3 bg-slate-100 rounded-xl px-4 py-3 flex-1">
            <Search size={20} className="text-slate-400" />

            <input
              type="text"
              placeholder="Search guest by name, email, phone or room..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none w-full text-sm text-slate-700"
            />
          </div>

          <button className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50">
            All Guests
          </button>

        </div>

      </div>

      {/* Guest Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        <div className="p-5 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-800">
            Guest Directory
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            {filteredGuests.length} guests found
          </p>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-50">

              <tr>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Guest
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Contact
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Room
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Stay
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Status
                </th>

                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Action
                </th>
              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100">

              {filteredGuests.map((guest) => (
                <GuestRow
                  key={guest.id}
                  guest={guest}
                  onView={viewGuest}
                  onDelete={handleDelete}
                />
              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Add Guest Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">

            <div className="flex items-center justify-between p-6 border-b border-slate-200">

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Add New Guest
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Enter guest information
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center"
              >
                <X size={20} />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="p-6">

              {/* Personal Information */}
              <h3 className="font-bold text-slate-800 mb-4">
                Personal Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <InputField
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter guest name"
                  required
                />

                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="guest@example.com"
                  required
                />

                <InputField
                  label="Phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  required
                />

                <InputField
                  label="Nationality"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                  placeholder="Indian"
                />

              </div>

              {/* Stay Information */}
              <h3 className="font-bold text-slate-800 mt-7 mb-4">
                Stay Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <InputField
                  label="Room Number"
                  name="room"
                  value={formData.room}
                  onChange={handleChange}
                  placeholder="e.g. 204"
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Guest Type
                  </label>

                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Regular">Regular</option>
                    <option value="VIP">VIP</option>
                  </select>
                </div>

                <InputField
                  label="Check In"
                  name="checkIn"
                  type="date"
                  value={formData.checkIn}
                  onChange={handleChange}
                  required
                />

                <InputField
                  label="Check Out"
                  name="checkOut"
                  type="date"
                  value={formData.checkOut}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mt-4">

                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Active">Active</option>
                  <option value="Checked Out">Checked Out</option>
                </select>

              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 mt-8">

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
                >
                  Add Guest
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* Guest Details Modal */}
      {showDetails && selectedGuest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-2xl w-full max-w-lg">

            <div className="flex items-center justify-between p-6 border-b">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xl font-bold">
                  {selectedGuest.name.charAt(0)}
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    {selectedGuest.name}
                  </h2>

                  <p className="text-sm text-slate-400">
                    {selectedGuest.id}
                  </p>
                </div>

              </div>

              <button
                onClick={() => setShowDetails(false)}
                className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center"
              >
                <X size={20} />
              </button>

            </div>

            <div className="p-6 space-y-5">

              <DetailRow
                icon={<Mail size={18} />}
                label="Email"
                value={selectedGuest.email}
              />

              <DetailRow
                icon={<Phone size={18} />}
                label="Phone"
                value={selectedGuest.phone}
              />

              <DetailRow
                icon={<MapPin size={18} />}
                label="Nationality"
                value={selectedGuest.nationality}
              />

              <DetailRow
                icon={<BedDouble size={18} />}
                label="Room"
                value={`Room ${selectedGuest.room}`}
              />

              <DetailRow
                icon={<CalendarDays size={18} />}
                label="Stay"
                value={`${selectedGuest.checkIn} → ${selectedGuest.checkOut}`}
              />

              <div className="flex gap-3">

                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                    selectedGuest.status === "Active"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {selectedGuest.status}
                </span>

                {selectedGuest.type === "VIP" && (
                  <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
                    ⭐ VIP Guest
                  </span>
                )}

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

/* Summary Card */

function SummaryCard({
  title,
  value,
  icon,
  iconBg,
  iconColor,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h3 className="text-3xl font-bold text-slate-800 mt-2">
            {value}
          </h3>
        </div>

        <div
          className={`w-12 h-12 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

/* Guest Row */

function GuestRow({
  guest,
  onView,
  onDelete,
}) {
  return (
    <tr className="hover:bg-slate-50 transition">

      <td className="px-6 py-5">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            {guest.name.charAt(0)}
          </div>

          <div>

            <p className="font-semibold text-slate-800">
              {guest.name}
            </p>

            <p className="text-xs text-slate-400">
              {guest.id}
            </p>

            {guest.type === "VIP" && (
              <span className="text-xs text-amber-600 font-semibold">
                ⭐ VIP
              </span>
            )}

          </div>

        </div>

      </td>

      <td className="px-6 py-5">

        <p className="text-sm text-slate-700">
          {guest.email}
        </p>

        <p className="text-xs text-slate-400 mt-1">
          {guest.phone}
        </p>

      </td>

      <td className="px-6 py-5">

        <span className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg text-sm font-semibold">
          <BedDouble size={15} />
          {guest.room}
        </span>

      </td>

      <td className="px-6 py-5">

        <p className="text-sm text-slate-700">
          {guest.checkIn}
        </p>

        <p className="text-xs text-slate-400">
          to {guest.checkOut}
        </p>

      </td>

      <td className="px-6 py-5">

        <span
          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
            guest.status === "Active"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {guest.status}
        </span>

      </td>

      <td className="px-6 py-5">

        <div className="flex items-center justify-end gap-2">

          <button
            onClick={() => onView(guest)}
            className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-indigo-600 flex items-center justify-center"
            title="View"
          >
            <Eye size={17} />
          </button>

          <button
            className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-600 flex items-center justify-center"
            title="Edit"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => onDelete(guest.id)}
            className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-red-100 text-slate-600 hover:text-red-600 flex items-center justify-center"
            title="Delete"
          >
            <Trash2 size={17} />
          </button>

          <button className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center">
            <MoreVertical size={17} className="text-slate-500" />
          </button>

        </div>

      </td>

    </tr>
  );
}

/* Input */

function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
}) {
  return (
    <div>

      <label className="block text-sm font-medium text-slate-600 mb-2">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
      />

    </div>
  );
}

/* Details Row */

function DetailRow({
  icon,
  label,
  value,
}) {
  return (
    <div className="flex items-center gap-4">

      <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center">
        {icon}
      </div>

      <div>
        <p className="text-xs text-slate-400">
          {label}
        </p>

        <p className="text-sm font-semibold text-slate-700 mt-1">
          {value}
        </p>
      </div>

    </div>
  );
}

export default Guests;