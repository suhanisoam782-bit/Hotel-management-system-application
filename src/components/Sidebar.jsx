import {
  LayoutDashboard,
  CalendarCheck,
  BedDouble,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  Hotel,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Reservations",
      path: "/reservations",
      icon: CalendarCheck,
    },
    {
      name: "Rooms",
      path: "/rooms",
      icon: BedDouble,
    },
    {
      name: "Guests",
      path: "/guests",
      icon: Users,
    },
    {
      name: "Staff",
      path: "/staff",
      icon: Users,
    },
    {
      name: "Payments",
      path: "/payments",
      icon: CreditCard,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: BarChart3,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="relative w-64 min-h-screen text-white overflow-hidden shrink-0">

      {/* Hotel Background */}
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
        alt="Hotel"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/60"></div>

      {/* Sidebar Content */}
      <div className="relative z-10 flex flex-col min-h-screen">

        {/* Logo */}
        <div className="px-6 py-7 border-b border-white/10">

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg">
              <Hotel size={24} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide">
                StaySphere
              </h1>

              <p className="text-xs text-white/60">
                Hotel Management
              </p>
            </div>

          </div>

        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6">

          <p className="text-xs uppercase tracking-wider text-white/40 px-3 mb-3">
            Main Menu
          </p>

          <div className="space-y-2">

            {menuItems.map((item) => {

              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-indigo-600 text-white shadow-lg"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >

                  <Icon size={20} />

                  <span className="text-sm font-medium">
                    {item.name}
                  </span>

                </NavLink>
              );
            })}

          </div>

        </nav>

        {/* Bottom Card */}
        <div className="p-4">

          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4">

            <p className="text-sm font-semibold">
              Better Stays
            </p>

            <p className="text-xs text-white/60 mt-1">
              Brighter Tomorrow
            </p>

          </div>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;