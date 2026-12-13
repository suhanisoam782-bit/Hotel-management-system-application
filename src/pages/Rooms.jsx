
import { useEffect, useMemo, useState } from "react";
import {
  BedDouble,
  Plus,
  Search,
  Users,
  Pencil,
  Trash2,
  X,
  IndianRupee,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/rooms";

// Automatic images based on room type
const roomImages = {
  standard:
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=85",
  deluxe:
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85",
  luxury:
    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=85",
  premium:
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=85",
  suite:
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85",
};

const getRoomImage = (type = "") => {
  const roomType = String(type).toLowerCase();

  if (roomType.includes("premium")) return roomImages.premium;
  if (roomType.includes("luxury")) return roomImages.luxury;
  if (roomType.includes("deluxe")) return roomImages.deluxe;
  if (roomType.includes("suite")) return roomImages.suite;

  return roomImages.standard;
};

const sampleRooms = [
  {
    _id: "demo-101",
    number: "101",
    type: "Standard Room",
    price: 2500,
    capacity: 2,
    status: "Available",
    image: getRoomImage("Standard Room"),
  },
  {
    _id: "demo-102",
    number: "102",
    type: "Deluxe Room",
    price: 4500,
    capacity: 3,
    status: "Occupied",
    image: getRoomImage("Deluxe Room"),
  },
  {
    _id: "demo-103",
    number: "103",
    type: "Luxury Suite",
    price: 7500,
    capacity: 4,
    status: "Available",
    image: getRoomImage("Luxury Suite"),
  },
  {
    _id: "demo-104",
    number: "104",
    type: "Premium Suite",
    price: 9000,
    capacity: 4,
    status: "Cleaning",
    image: getRoomImage("Premium Suite"),
  },
];

const emptyForm = {
  number: "",
  type: "Standard Room",
  price: "",
  capacity: 2,
  status: "Available",
  image: "",
};

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [apiConnected, setApiConnected] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const loadRooms = async () => {
    setLoading(true);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const result = await response.json();

      if (!result.success || !Array.isArray(result.data)) {
        throw new Error("Invalid rooms response");
      }

      // Add an automatic image when a database room has no image.
      const roomsWithImages = result.data.map((room) => ({
        ...room,
        image: room.image || getRoomImage(room.type),
      }));

      setRooms(roomsWithImages);
      setApiConnected(true);
    } catch (error) {
      console.error("Rooms API error:", error);
      setApiConnected(false);

      setRooms((current) =>
        current.length > 0 ? current : sampleRooms
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        String(room.number ?? "")
          .toLowerCase()
          .includes(searchText) ||
        String(room.type ?? "")
          .toLowerCase()
          .includes(searchText);

      const matchesStatus =
        statusFilter === "All" || room.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [rooms, search, statusFilter]);

  const openAddModal = () => {
    setEditingRoom(null);
    setForm({ ...emptyForm });
    setModalOpen(true);
  };

  const openEditModal = (room) => {
    setEditingRoom(room);

    setForm({
      number: room.number || "",
      type: room.type || "Standard Room",
      price: room.price ?? "",
      capacity: room.capacity ?? 2,
      status: room.status || "Available",
      image: room.image || "",
    });

    setModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      number: form.number.trim(),
      price: Number(form.price),
      capacity: Number(form.capacity),
      image: form.image.trim() || getRoomImage(form.type),
    };

    if (
      !payload.number ||
      !payload.type ||
      !Number.isFinite(payload.price) ||
      payload.price <= 0 ||
      !Number.isFinite(payload.capacity) ||
      payload.capacity < 1
    ) {
      alert("Please enter valid room details.");
      return;
    }

    // Demo mode: update only the local UI.
    if (!apiConnected) {
      if (editingRoom) {
        setRooms((previous) =>
          previous.map((room) =>
            room._id === editingRoom._id
              ? { ...payload, _id: room._id }
              : room
          )
        );
      } else {
        setRooms((previous) => [
          ...previous,
          { ...payload, _id: `demo-${Date.now()}` },
        ]);
      }

      setModalOpen(false);
      return;
    }

    try {
      const url = editingRoom
        ? `${API_URL}/${editingRoom._id}`
        : API_URL;

      const response = await fetch(url, {
        method: editingRoom ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || result.message || "Save failed"
        );
      }

      await loadRooms();
      setModalOpen(false);
    } catch (error) {
      alert(`Room save nahi hua: ${error.message}`);
    }
  };

  const deleteRoom = async (room) => {
    if (!window.confirm(`Delete room ${room.number}?`)) {
      return;
    }

    if (!apiConnected) {
      setRooms((previous) =>
        previous.filter((item) => item._id !== room._id)
      );
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${room._id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Delete failed");
      }

      await loadRooms();
    } catch (error) {
      alert(`Room delete nahi hua: ${error.message}`);
    }
  };

  const updateStatus = async (room, status) => {
    if (!apiConnected) {
      setRooms((previous) =>
        previous.map((item) =>
          item._id === room._id ? { ...item, status } : item
        )
      );
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${room._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Update failed");
      }

      setRooms((previous) =>
        previous.map((item) =>
          item._id === room._id
            ? {
                ...result.data,
                image:
                  result.data.image || getRoomImage(result.data.type),
              }
            : item
        )
      );
    } catch (error) {
      alert(`Status update nahi hua: ${error.message}`);
    }
  };

  const statusClass = (status) => {
    if (status === "Available") {
      return "bg-emerald-100 text-emerald-700";
    }

    if (status === "Occupied") {
      return "bg-rose-100 text-rose-700";
    }

    if (status === "Cleaning") {
      return "bg-amber-100 text-amber-700";
    }

    return "bg-slate-200 text-slate-700";
  };

  const availableCount = rooms.filter(
    (room) => room.status === "Available"
  ).length;

  const occupiedCount = rooms.filter(
    (room) => room.status === "Occupied"
  ).length;

  const cleaningCount = rooms.filter(
    (room) => room.status === "Cleaning"
  ).length;

  return (
    <main className="min-h-screen bg-slate-100 p-4 text-slate-800 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Page heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              StaySphere / Management
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Rooms
            </h1>

            <p className="mt-2 text-slate-500">
              Manage hotel rooms, pricing and availability.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={loadRooms}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 font-semibold transition hover:bg-slate-50"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              <Plus size={19} />
              Add Room
            </button>
          </div>
        </div>

        {!apiConnected && !loading && (
          <div className="mb-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Demo mode: backend/database connect nahi hai. Sample
            rooms dikh rahe hain. Demo changes permanent save nahi honge.
            MongoDB connection aur backend status check karein.
          </div>
        )}

        {/* Statistics */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              label: "Total Rooms",
              value: rooms.length,
              color: "text-blue-600",
              icon: BedDouble,
            },
            {
              label: "Available",
              value: availableCount,
              color: "text-emerald-600",
              icon: Users,
            },
            {
              label: "Occupied",
              value: occupiedCount,
              color: "text-rose-600",
              icon: BedDouble,
            },
          ].map(({ label, value, color, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {label}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold">
                    {value}
                  </p>
                </div>

                <div className={`rounded-xl bg-slate-100 p-3 ${color}`}>
                  <Icon size={25} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search and filter */}
        <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search room number or type..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:bg-white"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
            <option value="Cleaning">Cleaning</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>

        {/* Room cards */}
        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center text-slate-500">
            Loading rooms...
          </div>
        ) : filteredRooms.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <BedDouble
              size={44}
              className="mx-auto mb-4 text-slate-300"
            />

            <h2 className="text-xl font-bold">No rooms found</h2>

            <p className="mt-2 text-slate-500">
              Search change karein ya Add Room button se room add karein.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredRooms.map((room) => (
              <article
                key={room._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-52 bg-slate-200">
                  <img
                    src={room.image || getRoomImage(room.type)}
                    alt={room.type || "Hotel room"}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = roomImages.standard;
                    }}
                  />

                  <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-xs font-bold ${statusClass(room.status)}`}
                  >
                    {room.status}
                  </span>

                  <span className="absolute bottom-3 left-3 rounded-lg bg-slate-950/80 px-3 py-1.5 text-sm font-bold text-white">
                    Room {room.number}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-extrabold">
                        {room.type}
                      </h2>

                      <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                        <Users size={16} />
                        Up to {room.capacity} guests
                      </p>
                    </div>

                    <p className="flex items-center gap-1 whitespace-nowrap text-lg font-extrabold text-blue-700">
                      <IndianRupee size={17} />
                      {Number(room.price).toLocaleString("en-IN")}

                      <span className="text-xs font-medium text-slate-400">
                        /night
                      </span>
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">
                      Update room status
                    </label>

                    <select
                      value={room.status}
                      onChange={(event) =>
                        updateStatus(room, event.target.value)
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    >
                      <option>Available</option>
                      <option>Occupied</option>
                      <option>Cleaning</option>
                      <option>Maintenance</option>
                    </select>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={() => openEditModal(room)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-blue-200 py-2.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteRoom(room)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-200 py-2.5 text-sm font-bold text-rose-600 transition hover:bg-rose-50"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-400">
          Showing {filteredRooms.length} of {rooms.length} rooms
          {cleaningCount > 0
            ? ` · ${cleaningCount} room(s) need cleaning`
            : ""}
        </p>
      </div>

      {/* Add/Edit Room Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4">
          <section className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-extrabold">
                  {editingRoom ? "Edit Room" : "Add New Room"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enter the room details below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Room Number
                  </label>

                  <input
                    required
                    value={form.number}
                    onChange={(event) =>
                      setForm({ ...form, number: event.target.value })
                    }
                    placeholder="e.g. 201"
                    className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Room Type
                  </label>

                  <select
                    value={form.type}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        type: event.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-blue-500"
                  >
                    <option>Standard Room</option>
                    <option>Deluxe Room</option>
                    <option>Luxury Suite</option>
                    <option>Premium Suite</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Price per Night (₹)
                  </label>

                  <input
                    required
                    min="1"
                    type="number"
                    value={form.price}
                    onChange={(event) =>
                      setForm({ ...form, price: event.target.value })
                    }
                    placeholder="2500"
                    className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold">
                    Guest Capacity
                  </label>

                  <input
                    required
                    min="1"
                    type="number"
                    value={form.capacity}
                    onChange={(event) =>
                      setForm({ ...form, capacity: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Optional image URL */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold">
                  Image URL (Optional)
                </label>

                <input
                  value={form.image}
                  onChange={(event) =>
                    setForm({ ...form, image: event.target.value })
                  }
                  placeholder="Blank chhodein for automatic image"
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-blue-500"
                />

                <p className="mt-1 text-xs text-slate-500">
                  Image URL blank rakhne par room type ke hisaab se image select hogi.
                </p>

                <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
                  <img
                    src={form.image.trim() || getRoomImage(form.type)}
                    alt={`${form.type} preview`}
                    className="h-40 w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = roomImages.standard;
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold">
                  Status
                </label>

                <select
                  value={form.status}
                  onChange={(event) =>
                    setForm({ ...form, status: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-blue-500"
                >
                  <option>Available</option>
                  <option>Occupied</option>
                  <option>Cleaning</option>
                  <option>Maintenance</option>
                </select>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 py-3 font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-700"
                >
                  {editingRoom ? "Save Changes" : "Add Room"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default Rooms;
