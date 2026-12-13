import { Users, MoreVertical } from "lucide-react";

function RoomCard({ room }) {
  const statusStyles = {
    Available: {
      badge: "bg-emerald-100 text-emerald-600",
      dot: "bg-emerald-500",
    },
    Occupied: {
      badge: "bg-blue-100 text-blue-600",
      dot: "bg-blue-500",
    },
    Cleaning: {
      badge: "bg-orange-100 text-orange-600",
      dot: "bg-orange-500",
    },
    Maintenance: {
      badge: "bg-red-100 text-red-600",
      dot: "bg-red-500",
    },
  };

  const style = statusStyles[room.status];

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition duration-300">

      {/* Image */}
      <div className="relative h-44 overflow-hidden">

        <img
          src={room.image}
          alt={room.type}
          className="w-full h-full object-cover hover:scale-105 transition duration-500"
        />

        {/* Room Number */}
        <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-lg text-xs font-bold text-slate-800 shadow">
          Room {room.number}
        </div>

        {/* Status */}
        <div
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${style.badge}`}
        >
          <span
            className={`inline-block w-2 h-2 rounded-full ${style.dot} mr-1`}
          ></span>

          {room.status}
        </div>

        {/* More Button */}
        <button className="absolute bottom-3 right-3 w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow">
          <MoreVertical size={18} />
        </button>

      </div>

      {/* Room Details */}
      <div className="p-4">

        <h3 className="text-lg font-bold text-slate-800">
          {room.type}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-indigo-600 font-bold">
            {room.price}
          </span>

          <span className="text-xs text-slate-400">
            / night
          </span>
        </div>

        {/* Guests */}
        <div className="flex items-center gap-2 mt-2">
          <Users size={16} className="text-slate-400" />

          <span className="text-sm text-slate-500">
            {room.capacity} Guests
          </span>
        </div>

        {/* View Details */}
        <div className="border-t border-slate-100 mt-4 pt-3">

          <button className="w-full flex items-center justify-between text-sm font-semibold text-indigo-600 hover:text-indigo-800">

            <span>View Details</span>

            <span className="text-lg">
              →
            </span>

          </button>

        </div>

      </div>

    </div>
  );
}

export default RoomCard;