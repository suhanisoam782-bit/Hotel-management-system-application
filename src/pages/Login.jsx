 
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Hotel,
  BedDouble,
  CalendarDays,
  UsersRound,
  ChartNoAxesColumn,
  Moon,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    role: "Admin",
    email: "admin@staysphere.com",
    password: "admin123",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo login
    if (
      formData.email === "admin@staysphere.com" &&
      formData.password === "admin123"
    ) {
      const user = {
        name: formData.role,
        email: formData.email,
        role: formData.role,
      };

      localStorage.setItem("staySphereUser", JSON.stringify(user));

      if (rememberMe) {
        localStorage.setItem("staySphereRemember", "true");
      } else {
        localStorage.removeItem("staySphereRemember");
      }

      navigate("/dashboard");
    } else {
      alert("Invalid email or password. Please try again.");
    }
  };

  const features = [
    { icon: BedDouble, title: "Room", subtitle: "Management" },
    { icon: CalendarDays, title: "Online", subtitle: "Bookings" },
    { icon: UsersRound, title: "Guest", subtitle: "Management" },
    {
      icon: ChartNoAxesColumn,
      title: "Reports &",
      subtitle: "Analytics",
    },
  ];

  return (
    <main
      className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-slate-950 bg-cover bg-center bg-no-repeat px-4 py-8 text-white sm:px-6"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2400&q=90')",
      }}
    >
      {/* Dark overlay: image stays sharp, no blur */}
      <div className="absolute inset-0 bg-slate-950/35" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/40" />

      {/* Top-left brand */}
      <div className="absolute left-5 top-5 z-10 flex items-center gap-3 sm:left-10 sm:top-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-blue-500/30 sm:h-14 sm:w-14">
          <BedDouble size={30} strokeWidth={2.3} />
        </div>

        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Stay<span className="text-cyan-400">Sphere</span>
          </h1>
          <p className="text-sm text-blue-100">Hotel Management</p>
        </div>
      </div>

      {/* Top-right hospitality label */}
      <div className="absolute right-5 top-6 z-10 hidden items-center gap-3 sm:flex sm:right-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-300/30 bg-blue-700/70">
          <Moon size={24} className="text-cyan-200" />
        </div>
        <p className="text-sm leading-5 text-blue-100">
          Experience
          <br />
          <span className="font-bold text-white">Hospitality</span>
        </p>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center pt-16 sm:pt-12">
        {/* Login card */}
        <section className="w-full rounded-3xl border border-cyan-400/70 bg-slate-950/75 p-5 shadow-2xl shadow-cyan-950/50 backdrop-blur-md sm:p-8">
          <div className="mb-5 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-blue-500/30">
              <Hotel size={30} />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Welcome Back
            </h2>
            <p className="mt-2 text-sm text-blue-100 sm:text-base">
              Sign in to access your hotel dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role */}
            <div>
              <label
                htmlFor="role"
                className="mb-1.5 block text-sm font-semibold text-white"
              >
                Login As
              </label>

              <div className="relative">
                <UserRound
                  size={20}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-200"
                />
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-xl border border-blue-400/40 bg-blue-950/75 py-3 pl-12 pr-10 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                >
                  <option className="bg-slate-900" value="Admin">
                    Admin
                  </option>
                  <option className="bg-slate-900" value="Manager">
                    Manager
                  </option>
                  <option className="bg-slate-900" value="Receptionist">
                    Receptionist
                  </option>
                </select>
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-cyan-200">
                  ⌄
                </span>
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-semibold"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={20}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-200"
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="username"
                  required
                  className="w-full rounded-xl border border-blue-400/40 bg-blue-950/75 py-3 pl-12 pr-4 text-sm text-white outline-none placeholder:text-blue-200/70 transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold"
                >
                  Password
                </label>

                <button
                  type="button"
                  onClick={() =>
                    alert(
                      "Please contact your hotel administrator to reset your password."
                    )
                  }
                  className="text-xs font-semibold text-cyan-300 transition hover:text-white"
                >
                  Forgot Password?
                </button>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={20}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-200"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-blue-400/40 bg-blue-950/75 py-3 pl-12 pr-12 text-sm text-white outline-none placeholder:text-blue-200/70 transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-200 transition hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex cursor-pointer items-center gap-2 text-sm text-blue-50">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 accent-cyan-400"
              />
              Remember me
            </label>

            {/* Sign in */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 py-3.5 font-bold text-white shadow-lg shadow-blue-600/30 transition duration-300 hover:scale-[1.01] hover:brightness-110 active:scale-[0.99]"
            >
              <LogIn size={21} />
              Sign In
            </button>
          </form>

          {/* Demo login */}
          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-cyan-400/30" />
            <span className="text-sm font-semibold text-blue-100">
              Demo Login
            </span>
            <span className="h-px flex-1 bg-cyan-400/30" />
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-cyan-400/30 bg-blue-900/60 p-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
              <UserRound size={24} />
            </div>

            <div className="min-w-0 text-sm leading-6 text-blue-50">
              <p>
                Email: <span className="font-semibold">admin@staysphere.com</span>
              </p>
              <p>
                Password: <span className="font-semibold">admin123</span>
              </p>
            </div>
          </div>

          <p className="mt-5 text-center text-sm font-medium italic text-cyan-200">
            Better Stays <span className="mx-2 text-cyan-400">•</span>
            Happier Guests
          </p>
        </section>

        {/* Feature tiles */}
        <div className="mt-5 grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
          {features.map(({ icon: Icon, title, subtitle }) => (
            <div
              key={title}
              className="flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-950/75 p-3 shadow-lg backdrop-blur-sm transition hover:border-cyan-300 hover:bg-blue-950/90"
            >
              <Icon size={24} className="shrink-0 text-cyan-300" />
              <div className="text-xs leading-4">
                <p className="font-bold text-white">{title}</p>
                <p className="text-blue-100">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs font-medium text-white drop-shadow sm:text-sm">
          <ShieldCheck size={18} className="text-cyan-300" />
          Secure · Reliable · Easy to Use
        </p>
      </div>
    </main>
  );
}

export default Login;
 