import { useState } from "react";

import {
  Search,
  Bell,
  ChevronDown,
  LogOut,
  User,
} from "lucide-react";


function Navbar() {

  const [showMenu, setShowMenu] = useState(false);


  /* ================= GET USER ================= */

  const savedUser = localStorage.getItem("staySphereUser");

  const user = savedUser
    ? JSON.parse(savedUser)
    : {
        name: "Admin",
        email: "admin@staysphere.com",
        role: "Administrator",
      };


  /* ================= LOGOUT ================= */

  const handleLogout = () => {

    localStorage.removeItem("staySphereUser");

    window.location.href = "/login";

  };


  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6">

      {/* ================= SEARCH ================= */}

      <div className="flex items-center gap-3 bg-slate-100 rounded-xl px-4 py-3 w-96">

        <Search
          size={20}
          className="text-slate-400"
        />

        <input
          type="text"
          placeholder="Search anything..."
          className="bg-transparent outline-none w-full text-sm text-slate-700"
        />

      </div>


      {/* ================= RIGHT SIDE ================= */}

      <div className="flex items-center gap-5">

        {/* Notification */}

        <button
          className="relative w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center"
        >

          <Bell
            size={21}
            className="text-slate-600"
          />

          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>

        </button>


        {/* Divider */}

        <div className="h-8 w-px bg-slate-200"></div>


        {/* User */}

        <div className="relative">

          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex items-center gap-3 cursor-pointer"
          >

            {/* Avatar */}

            <div className="relative">

              <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>

            </div>


            {/* User Info */}

            <div className="hidden sm:block text-left">

              <p className="text-sm font-semibold text-slate-800">
                {user.name}
              </p>

              <p className="text-xs text-slate-400">
                {user.role}
              </p>

            </div>


            <ChevronDown
              size={17}
              className="text-slate-400"
            />

          </button>


          {/* ================= DROPDOWN ================= */}

          {showMenu && (

            <div className="absolute right-0 top-14 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50">

              {/* User Info */}

              <div className="px-4 py-3 border-b border-slate-100">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <div>

                    <p className="font-semibold text-slate-800">
                      {user.name}
                    </p>

                    <p className="text-xs text-slate-400">
                      {user.email}
                    </p>

                  </div>

                </div>

              </div>


              {/* Profile */}

              <button
                onClick={() => {
                  window.location.href = "/settings";
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 text-slate-600 text-sm"
              >

                <User size={18} />

                My Profile

              </button>


              {/* Logout */}

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-500 text-sm"
              >

                <LogOut size={18} />

                Logout

              </button>

            </div>

          )}

        </div>

      </div>

    </header>
  );
}

export default Navbar;