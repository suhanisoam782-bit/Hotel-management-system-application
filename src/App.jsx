import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Reservations from "./pages/Reservation";
import Rooms from "./pages/Rooms";
import Guests from "./pages/Guests";
import Staff from "./pages/Staff";
import Payments from "./pages/Payments";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import { RoomProvider } from "./context/RoomContext";

function ProtectedRoute({ children }) {
  const user = localStorage.getItem("staySphereUser");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <RoomProvider>
      <Routes>

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Protected Pages */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="min-h-screen flex bg-slate-100">

                <Sidebar />

                <div className="flex-1 min-w-0">

                  <Navbar />

                  <Routes>

                    <Route
                      path="/dashboard"
                      element={<Dashboard />}
                    />

                    <Route
                      path="/reservations"
                      element={<Reservations />}
                    />

                    <Route
                      path="/rooms"
                      element={<Rooms />}
                    />

                    <Route
                      path="/guests"
                      element={<Guests />}
                    />

                    <Route
                      path="/staff"
                      element={<Staff />}
                    />

                    <Route
                      path="/payments"
                      element={<Payments />}
                    />

                    <Route
                      path="/reports"
                      element={<Reports />}
                    />

                    <Route
                      path="/settings"
                      element={<Settings />}
                    />

                    <Route
                      path="/"
                      element={
                        <Navigate
                          to="/dashboard"
                          replace
                        />
                      }
                    />

                    <Route
                      path="*"
                      element={
                        <Navigate
                          to="/dashboard"
                          replace
                        />
                      }
                    />

                  </Routes>

                </div>

              </div>
            </ProtectedRoute>
          }
        />

      </Routes>
    </RoomProvider>
  );
}

export default App;