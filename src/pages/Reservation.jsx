import { useState } from "react";
import {
  Search,
  Plus,
  X,
  CalendarCheck,
  Users,
  BedDouble,
  Eye,
  Trash2,
} from "lucide-react";

import { useRooms } from "../context/RoomContext";


function Reservations() {
  const {
    rooms,
    updateRoomStatus,
  } = useRooms();

  const [reservations, setReservations] = useState([
    {
      id: "RES-1001",
      guest: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "9876543210",
      room: "102",
      checkIn: "2026-09-10",
      checkOut: "2026-09-12",
      guests: 2,
      amount: 9000,
      status: "Confirmed",
    },
    {
      id: "RES-1002",
      guest: "Priya Singh",
      email: "priya@gmail.com",
      phone: "9876543211",
      room: "103",
      checkIn: "2026-09-11",
      checkOut: "2026-09-14",
      guests: 3,
      amount: 22500,
      status: "Pending",
    },
    {
      id: "RES-1003",
      guest: "Aman Verma",
      email: "aman@gmail.com",
      phone: "9876543212",
      room: "101",
      checkIn: "2026-09-10",
      checkOut: "2026-09-11",
      guests: 2,
      amount: 2500,
      status: "Checked In",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedReservation, setSelectedReservation] =
    useState(null);

  const [form, setForm] = useState({
    guest: "",
    email: "",
    phone: "",
    room: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    status: "Confirmed",
  });

  // Only available rooms
  const availableRooms = rooms.filter(
    (room) => room.status === "Available"
  );

  // Selected room
  const selectedRoom = rooms.find(
    (room) => room.number === form.room
  );

  // Calculate nights
  const calculateNights = () => {
    if (!form.checkIn || !form.checkOut) {
      return 0;
    }

    const start = new Date(form.checkIn);
    const end = new Date(form.checkOut);

    const difference =
      end.getTime() - start.getTime();

    const nights =
      difference / (1000 * 60 * 60 * 24);

    return nights > 0 ? nights : 0;
  };

  const nights = calculateNights();

  const totalAmount =
    selectedRoom && nights
      ? selectedRoom.price * nights
      : 0;

  // Input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Open modal
  const openModal = () => {
    setForm({
      guest: "",
      email: "",
      phone: "",
      room: "",
      checkIn: "",
      checkOut: "",
      guests: 1,
      status: "Confirmed",
    });

    setShowModal(true);
  };

  // Create reservation
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.guest ||
      !form.email ||
      !form.phone ||
      !form.room ||
      !form.checkIn ||
      !form.checkOut
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (!selectedRoom) {
      alert("Please select a room.");
      return;
    }

    if (nights <= 0) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    if (Number(form.guests) > selectedRoom.capacity) {
      alert(
        `This room can accommodate maximum ${selectedRoom.capacity} guests.`
      );
      return;
    }

    const newReservation = {
      id: `RES-${Math.floor(
        1000 + Math.random() * 9000
      )}`,
      guest: form.guest,
      email: form.email,
      phone: form.phone,
      room: form.room,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      guests: Number(form.guests),
      amount: totalAmount,
      status: form.status,
    };

    setReservations((prev) => [
      newReservation,
      ...prev,
    ]);

    // Room automatically becomes occupied
    updateRoomStatus(
      selectedRoom.id,
      "Occupied"
    );

    setShowModal(false);

    alert(
      `Reservation created successfully!\nRoom ${selectedRoom.number} is now Occupied.`
    );
  };

  // Delete reservation
  const handleDelete = (reservation) => {
    const confirmDelete = window.confirm(
      `Delete reservation ${reservation.id}?`
    );

    if (!confirmDelete) return;

    setReservations((prev) =>
      prev.filter(
        (item) => item.id !== reservation.id
      )
    );

    // Make room available again
    const room = rooms.find(
      (item) => item.number === reservation.room
    );

    if (room) {
      updateRoomStatus(room.id, "Available");
    }
  };

  // Search
  const filteredReservations =
    reservations.filter((reservation) => {
      const searchText =
        search.toLowerCase();

      return (
        reservation.guest
          .toLowerCase()
          .includes(searchText) ||
        reservation.id
          .toLowerCase()
          .includes(searchText) ||
        reservation.room
          .toLowerCase()
          .includes(searchText)
      );
    });

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Reservations
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Manage hotel bookings and reservations
          </p>
        </div>

        <button
          onClick={openModal}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-medium shadow-md"
        >
          <Plus size={19} />
          New Reservation
        </button>

      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6">

        <div className="flex items-center gap-3 bg-slate-100 rounded-xl px-4 py-3 w-full md:w-96">
          <Search
            size={20}
            className="text-slate-400"
          />

          <input
            type="text"
            placeholder="Search guest, room or reservation..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-50 border-b border-slate-200">

              <tr>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Reservation
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Guest
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Room
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Stay
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Amount
                </th>

                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Status
                </th>

                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Action
                </th>
              </tr>

            </thead>

            <tbody>

              {filteredReservations.map(
                (reservation) => (
                  <tr
                    key={reservation.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >

                    {/* Reservation */}
                    <td className="px-6 py-5">

                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                          <CalendarCheck
                            size={19}
                            className="text-indigo-600"
                          />
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {reservation.id}
                          </p>

                          <p className="text-xs text-slate-400">
                            {reservation.phone}
                          </p>
                        </div>

                      </div>

                    </td>

                    {/* Guest */}
                    <td className="px-6 py-5">

                      <p className="font-medium text-slate-800">
                        {reservation.guest}
                      </p>

                      <p className="text-xs text-slate-400">
                        {reservation.email}
                      </p>

                    </td>

                    {/* Room */}
                    <td className="px-6 py-5">

                      <div className="flex items-center gap-2">

                        <BedDouble
                          size={17}
                          className="text-indigo-500"
                        />

                        <span className="font-semibold text-slate-700">
                          Room {reservation.room}
                        </span>

                      </div>

                    </td>

                    {/* Stay */}
                    <td className="px-6 py-5">

                      <p className="text-sm text-slate-700">
                        {reservation.checkIn}
                      </p>

                      <p className="text-xs text-slate-400">
                        to {reservation.checkOut}
                      </p>

                    </td>

                    {/* Amount */}
                    <td className="px-6 py-5">

                      <p className="font-bold text-indigo-600">
                        ₹{reservation.amount.toLocaleString()}
                      </p>

                    </td>

                    {/* Status */}
                    <td className="px-6 py-5">

                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                          reservation.status ===
                          "Confirmed"
                            ? "bg-emerald-100 text-emerald-700"
                            : reservation.status ===
                              "Pending"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {reservation.status}
                      </span>

                    </td>

                    {/* Actions */}
                    <td className="px-6 py-5">

                      <div className="flex justify-end gap-2">

                        <button
                          onClick={() =>
                            setSelectedReservation(
                              reservation
                            )
                          }
                          className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-indigo-100 flex items-center justify-center text-slate-600 hover:text-indigo-600"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(
                              reservation
                            )
                          }
                          className="w-9 h-9 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-500"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

        {filteredReservations.length === 0 && (
          <div className="p-12 text-center">

            <CalendarCheck
              size={45}
              className="mx-auto text-slate-300 mb-3"
            />

            <h3 className="text-lg font-semibold text-slate-700">
              No reservations found
            </h3>

            <p className="text-sm text-slate-400 mt-1">
              Try another search.
            </p>

          </div>
        )}

      </div>

      {/* New Reservation Modal */}
      {showModal && (

        <div className="fixed inset-0 bg-slate-950/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">

            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  New Reservation
                </h2>

                <p className="text-xs text-slate-400 mt-1">
                  Create a new hotel booking
                </p>
              </div>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center"
              >
                <X size={20} />
              </button>

            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-5"
            >

              {/* Guest Details */}
              <div>

                <h3 className="font-semibold text-slate-800 mb-3">
                  Guest Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <input
                    name="guest"
                    value={form.guest}
                    onChange={handleChange}
                    placeholder="Guest Name"
                    className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                  <div className="relative">
                    <Users
                      size={18}
                      className="absolute left-3 top-3.5 text-slate-400"
                    />

                    <input
                      name="guests"
                      type="number"
                      min="1"
                      value={form.guests}
                      onChange={handleChange}
                      placeholder="Number of Guests"
                      className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                </div>

              </div>

              {/* Booking Details */}
              <div>

                <h3 className="font-semibold text-slate-800 mb-3">
                  Booking Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  {/* Room */}
                  <select
                    name="room"
                    value={form.room}
                    onChange={handleChange}
                    className="border border-slate-200 rounded-xl px-4 py-3 outline-none"
                  >
                    <option value="">
                      Select Available Room
                    </option>

                    {availableRooms.map(
                      (room) => (
                        <option
                          key={room.id}
                          value={room.number}
                        >
                          Room {room.number} -{" "}
                          {room.type} - ₹
                          {room.price.toLocaleString()}
                        </option>
                      )
                    )}

                  </select>

                  {/* Status */}
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="border border-slate-200 rounded-xl px-4 py-3 outline-none"
                  >
                    <option value="Confirmed">
                      Confirmed
                    </option>

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Checked In">
                      Checked In
                    </option>
                  </select>

                  {/* Check In */}
                  <div>

                    <label className="text-xs text-slate-500">
                      Check-in
                    </label>

                    <input
                      name="checkIn"
                      type="date"
                      value={form.checkIn}
                      onChange={handleChange}
                      className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 outline-none"
                    />

                  </div>

                  {/* Check Out */}
                  <div>

                    <label className="text-xs text-slate-500">
                      Check-out
                    </label>

                    <input
                      name="checkOut"
                      type="date"
                      value={form.checkOut}
                      onChange={handleChange}
                      className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 outline-none"
                    />

                  </div>

                </div>

              </div>

              {/* Billing */}
              <div className="bg-indigo-50 rounded-2xl p-5">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-slate-500">
                      Selected Room
                    </p>

                    <p className="font-semibold text-slate-800">
                      {selectedRoom
                        ? `Room ${selectedRoom.number}`
                        : "Not selected"}
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="text-sm text-slate-500">
                      Nights
                    </p>

                    <p className="font-semibold text-slate-800">
                      {nights}
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="text-sm text-slate-500">
                      Total
                    </p>

                    <p className="text-xl font-bold text-indigo-600">
                      ₹{totalAmount.toLocaleString()}
                    </p>

                  </div>

                </div>

              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">

                <button
                  type="button"
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="flex-1 border border-slate-200 py-3 rounded-xl font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium"
                >
                  Create Reservation
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* Details Modal */}
      {selectedReservation && (

        <div className="fixed inset-0 bg-slate-950/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl">

            <div className="flex items-center justify-between p-6 border-b border-slate-200">

              <h2 className="text-xl font-bold text-slate-800">
                Reservation Details
              </h2>

              <button
                onClick={() =>
                  setSelectedReservation(null)
                }
                className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center"
              >
                <X size={20} />
              </button>

            </div>

            <div className="p-6 space-y-4">

              <div>
                <p className="text-xs text-slate-400">
                  Reservation ID
                </p>

                <p className="font-semibold text-slate-800">
                  {selectedReservation.id}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  Guest
                </p>

                <p className="font-semibold text-slate-800">
                  {selectedReservation.guest}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  Room
                </p>

                <p className="font-semibold text-slate-800">
                  Room {selectedReservation.room}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  Stay
                </p>

                <p className="font-semibold text-slate-800">
                  {selectedReservation.checkIn}
                  {" → "}
                  {selectedReservation.checkOut}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  Guests
                </p>

                <p className="font-semibold text-slate-800">
                  {selectedReservation.guests}
                </p>
              </div>

              <div className="bg-indigo-50 rounded-xl p-4 flex justify-between">

                <span className="font-medium text-slate-600">
                  Total Amount
                </span>

                <span className="font-bold text-indigo-600">
                  ₹
                  {selectedReservation.amount.toLocaleString()}
                </span>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Reservations;