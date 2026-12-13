import { useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserX,
  BriefcaseBusiness,
  Mail,
  Phone,
  CalendarDays,
  X,
  Eye,
  Pencil,
  Trash2,
  MapPin,
} from "lucide-react";

function Staff() {
  const [staff, setStaff] = useState([
    {
      id: "ST-1001",
      name: "Aarav Sharma",
      email: "aarav@staysphere.com",
      phone: "+91 98765 43210",
      department: "Reception",
      position: "Front Desk Manager",
      joiningDate: "12 Jan 2024",
      salary: 42000,
      status: "Active",
    },
    {
      id: "ST-1002",
      name: "Ananya Singh",
      email: "ananya@staysphere.com",
      phone: "+91 98765 12345",
      department: "Housekeeping",
      position: "Housekeeping Supervisor",
      joiningDate: "18 Mar 2024",
      salary: 32000,
      status: "Active",
    },
    {
      id: "ST-1003",
      name: "Rohan Verma",
      email: "rohan@staysphere.com",
      phone: "+91 99887 66554",
      department: "Security",
      position: "Security Officer",
      joiningDate: "05 Jun 2023",
      salary: 28000,
      status: "Active",
    },
    {
      id: "ST-1004",
      name: "Meera Gupta",
      email: "meera@staysphere.com",
      phone: "+91 98700 11223",
      department: "Food & Beverage",
      position: "Restaurant Manager",
      joiningDate: "22 Aug 2024",
      salary: 38000,
      status: "Active",
    },
    {
      id: "ST-1005",
      name: "Vikram Mehta",
      email: "vikram@staysphere.com",
      phone: "+91 91234 56789",
      department: "Maintenance",
      position: "Maintenance Engineer",
      joiningDate: "10 Feb 2023",
      salary: 35000,
      status: "Inactive",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "Reception",
    position: "",
    joiningDate: "",
    salary: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newStaff = {
      id: `ST-${1001 + staff.length}`,
      ...formData,
      salary: Number(formData.salary),
    };

    setStaff([newStaff, ...staff]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "Reception",
      position: "",
      joiningDate: "",
      salary: "",
      status: "Active",
    });

    setShowForm(false);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this staff member?"
    );

    if (confirmDelete) {
      setStaff(staff.filter((member) => member.id !== id));
    }
  };

  const viewStaff = (member) => {
    setSelectedStaff(member);
    setShowDetails(true);
  };

  const filteredStaff = staff.filter((member) => {
    const value = search.toLowerCase();

    return (
      member.name.toLowerCase().includes(value) ||
      member.email.toLowerCase().includes(value) ||
      member.department.toLowerCase().includes(value) ||
      member.position.toLowerCase().includes(value)
    );
  });

  const totalStaff = staff.length;

  const activeStaff = staff.filter(
    (member) => member.status === "Active"
  ).length;

  const inactiveStaff = staff.filter(
    (member) => member.status === "Inactive"
  ).length;

  const departments = new Set(
    staff.map((member) => member.department)
  ).size;

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Staff Management
          </h1>

          <p className="text-slate-500 mt-1">
            Manage your hotel team and employee information
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold transition"
        >
          <Plus size={20} />
          Add Staff
        </button>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">

        <SummaryCard
          title="Total Staff"
          value={totalStaff}
          icon={<Users size={22} />}
          bg="bg-indigo-100"
          color="text-indigo-600"
        />

        <SummaryCard
          title="Active Staff"
          value={activeStaff}
          icon={<UserCheck size={22} />}
          bg="bg-emerald-100"
          color="text-emerald-600"
        />

        <SummaryCard
          title="Inactive Staff"
          value={inactiveStaff}
          icon={<UserX size={22} />}
          bg="bg-red-100"
          color="text-red-600"
        />

        <SummaryCard
          title="Departments"
          value={departments}
          icon={<BriefcaseBusiness size={22} />}
          bg="bg-purple-100"
          color="text-purple-600"
        />

      </div>

      {/* Search */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6">

        <div className="flex items-center gap-3 bg-slate-100 rounded-xl px-4 py-3">

          <Search
            size={20}
            className="text-slate-400"
          />

          <input
            type="text"
            placeholder="Search staff by name, email, department or position..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none w-full text-sm text-slate-700"
          />

        </div>

      </div>

      {/* Staff Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        <div className="p-5 border-b border-slate-200">

          <h2 className="text-lg font-bold text-slate-800">
            Employee Directory
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            {filteredStaff.length} staff members found
          </p>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-50">

              <tr>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Employee
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Contact
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Department
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Position
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Salary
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

              {filteredStaff.map((member) => (
                <StaffRow
                  key={member.id}
                  member={member}
                  onView={viewStaff}
                  onDelete={handleDelete}
                />
              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Add Staff Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">

            <div className="flex items-center justify-between p-6 border-b">

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Add New Staff
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Enter employee information
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center"
              >
                <X size={20} />
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6"
            >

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
                  placeholder="Enter employee name"
                  required
                />

                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="employee@staysphere.com"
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
                  label="Joining Date"
                  name="joiningDate"
                  type="date"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* Job Information */}
              <h3 className="font-bold text-slate-800 mt-7 mb-4">
                Job Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>

                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Department
                  </label>

                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option>Reception</option>
                    <option>Housekeeping</option>
                    <option>Security</option>
                    <option>Food & Beverage</option>
                    <option>Maintenance</option>
                    <option>Management</option>
                    <option>Human Resources</option>
                  </select>

                </div>

                <InputField
                  label="Position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  placeholder="e.g. Receptionist"
                  required
                />

                <InputField
                  label="Monthly Salary"
                  name="salary"
                  type="number"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="Enter salary"
                  required
                />

                <div>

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
                    <option value="Inactive">Inactive</option>
                  </select>

                </div>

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
                  Add Staff
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* Staff Details Modal */}
      {showDetails && selectedStaff && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-2xl w-full max-w-lg">

            <div className="flex items-center justify-between p-6 border-b">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl font-bold">
                  {selectedStaff.name.charAt(0)}
                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-800">
                    {selectedStaff.name}
                  </h2>

                  <p className="text-sm text-slate-400">
                    {selectedStaff.id}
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
                value={selectedStaff.email}
              />

              <DetailRow
                icon={<Phone size={18} />}
                label="Phone"
                value={selectedStaff.phone}
              />

              <DetailRow
                icon={<BriefcaseBusiness size={18} />}
                label="Department"
                value={selectedStaff.department}
              />

              <DetailRow
                icon={<Users size={18} />}
                label="Position"
                value={selectedStaff.position}
              />

              <DetailRow
                icon={<CalendarDays size={18} />}
                label="Joining Date"
                value={selectedStaff.joiningDate}
              />

              <DetailRow
                icon={<MapPin size={18} />}
                label="Monthly Salary"
                value={`₹${selectedStaff.salary.toLocaleString("en-IN")}`}
              />

              <div>

                <p className="text-xs text-slate-400 mb-2">
                  Employee Status
                </p>

                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                    selectedStaff.status === "Active"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {selectedStaff.status}
                </span>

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
  bg,
  color,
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
          className={`w-12 h-12 rounded-xl ${bg} ${color} flex items-center justify-center`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}


/* Staff Row */

function StaffRow({
  member,
  onView,
  onDelete,
}) {
  return (
    <tr className="hover:bg-slate-50 transition">

      <td className="px-6 py-5">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            {member.name.charAt(0)}
          </div>

          <div>

            <p className="font-semibold text-slate-800">
              {member.name}
            </p>

            <p className="text-xs text-slate-400">
              {member.id}
            </p>

          </div>

        </div>

      </td>

      <td className="px-6 py-5">

        <p className="text-sm text-slate-700">
          {member.email}
        </p>

        <p className="text-xs text-slate-400 mt-1">
          {member.phone}
        </p>

      </td>

      <td className="px-6 py-5">

        <span className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-600 text-xs font-semibold">
          {member.department}
        </span>

      </td>

      <td className="px-6 py-5">

        <p className="text-sm font-medium text-slate-700">
          {member.position}
        </p>

      </td>

      <td className="px-6 py-5">

        <p className="font-semibold text-slate-800">
          ₹{member.salary.toLocaleString("en-IN")}
        </p>

        <p className="text-xs text-slate-400">
          / month
        </p>

      </td>

      <td className="px-6 py-5">

        <span
          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
            member.status === "Active"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {member.status}
        </span>

      </td>

      <td className="px-6 py-5">

        <div className="flex items-center justify-end gap-2">

          <button
            onClick={() => onView(member)}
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
            onClick={() => onDelete(member.id)}
            className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-red-100 text-slate-600 hover:text-red-600 flex items-center justify-center"
            title="Delete"
          >
            <Trash2 size={17} />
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


/* Detail Row */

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

export default Staff;