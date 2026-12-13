import { useState } from "react";
import {
  User,
  Hotel,
  Bell,
  ShieldCheck,
  Palette,
  Save,
  Mail,
  Phone,
  MapPin,
  Lock,
} from "lucide-react";

function Settings() {
  const [activeTab, setActiveTab] = useState("profile");

  const [settings, setSettings] = useState({
    name: "Admin",
    email: "admin@staysphere.com",
    phone: "+91 98765 43210",
    hotelName: "StaySphere Hotel",
    address: "Agra, Uttar Pradesh, India",
    notifications: true,
    emailAlerts: true,
    darkMode: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  const tabs = [
    {
      id: "profile",
      name: "Profile",
      icon: User,
    },
    {
      id: "hotel",
      name: "Hotel Information",
      icon: Hotel,
    },
    {
      id: "notifications",
      name: "Notifications",
      icon: Bell,
    },
    {
      id: "security",
      name: "Security",
      icon: ShieldCheck,
    },
    {
      id: "appearance",
      name: "Appearance",
      icon: Palette,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800">
          Settings
        </h1>

        <p className="text-slate-500 mt-1">
          Manage your account and hotel preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Sidebar Settings */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 h-fit">

          <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold px-3 mb-3">
            Settings
          </p>

          <div className="space-y-2">

            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition ${
                    activeTab === tab.id
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon size={19} />

                  <span className="text-sm font-medium">
                    {tab.name}
                  </span>
                </button>
              );
            })}

          </div>
        </div>

        {/* Main Settings */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm">

          {/* Profile */}
          {activeTab === "profile" && (
            <div className="p-6">

              <SectionHeader
                icon={User}
                title="Admin Profile"
                description="Manage your personal account information."
              />

              <div className="flex items-center gap-5 mt-8 mb-8">

                <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-white text-3xl font-bold">
                  A
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {settings.name}
                  </h3>

                  <p className="text-sm text-slate-400">
                    Hotel Administrator
                  </p>

                  <button className="mt-2 text-sm text-indigo-600 font-semibold">
                    Change Photo
                  </button>
                </div>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <InputField
                  label="Full Name"
                  name="name"
                  value={settings.name}
                  onChange={handleChange}
                  icon={User}
                />

                <InputField
                  label="Email Address"
                  name="email"
                  value={settings.email}
                  onChange={handleChange}
                  icon={Mail}
                />

                <InputField
                  label="Phone Number"
                  name="phone"
                  value={settings.phone}
                  onChange={handleChange}
                  icon={Phone}
                />

                <InputField
                  label="Role"
                  value="Administrator"
                  disabled
                  icon={ShieldCheck}
                />

              </div>

            </div>
          )}

          {/* Hotel Information */}
          {activeTab === "hotel" && (
            <div className="p-6">

              <SectionHeader
                icon={Hotel}
                title="Hotel Information"
                description="Manage your hotel's basic information."
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">

                <InputField
                  label="Hotel Name"
                  name="hotelName"
                  value={settings.hotelName}
                  onChange={handleChange}
                  icon={Hotel}
                />

                <InputField
                  label="Hotel Email"
                  value="info@staysphere.com"
                  icon={Mail}
                />

                <InputField
                  label="Contact Number"
                  value="+91 98765 43210"
                  icon={Phone}
                />

                <InputField
                  label="Location"
                  name="address"
                  value={settings.address}
                  onChange={handleChange}
                  icon={MapPin}
                />

              </div>

              <div className="mt-5">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Hotel Description
                </label>

                <textarea
                  rows="5"
                  defaultValue="StaySphere is a modern hotel providing comfortable rooms, premium services and a memorable stay experience."
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                ></textarea>
              </div>

            </div>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <div className="p-6">

              <SectionHeader
                icon={Bell}
                title="Notifications"
                description="Control how you receive hotel updates."
              />

              <div className="mt-8 space-y-4">

                <ToggleSetting
                  title="Push Notifications"
                  description="Receive notifications about new bookings and updates."
                  name="notifications"
                  checked={settings.notifications}
                  onChange={handleChange}
                />

                <ToggleSetting
                  title="Email Alerts"
                  description="Receive important hotel updates through email."
                  name="emailAlerts"
                  checked={settings.emailAlerts}
                  onChange={handleChange}
                />

                <ToggleSetting
                  title="Booking Alerts"
                  description="Get notified whenever a new reservation is created."
                  checked={true}
                  disabled
                />

              </div>

            </div>
          )}

          {/* Security */}
          {activeTab === "security" && (
            <div className="p-6">

              <SectionHeader
                icon={ShieldCheck}
                title="Security"
                description="Protect your StaySphere administrator account."
              />

              <div className="mt-8 space-y-5">

                <InputField
                  label="Current Password"
                  type="password"
                  placeholder="Enter current password"
                  icon={Lock}
                />

                <InputField
                  label="New Password"
                  type="password"
                  placeholder="Enter new password"
                  icon={Lock}
                />

                <InputField
                  label="Confirm New Password"
                  type="password"
                  placeholder="Confirm new password"
                  icon={Lock}
                />

                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold transition">
                  Update Password
                </button>

              </div>

            </div>
          )}

          {/* Appearance */}
          {activeTab === "appearance" && (
            <div className="p-6">

              <SectionHeader
                icon={Palette}
                title="Appearance"
                description="Customize the look and feel of your dashboard."
              />

              <div className="mt-8">

                <h3 className="font-semibold text-slate-800">
                  Theme
                </h3>

                <p className="text-sm text-slate-400 mt-1">
                  Choose your preferred dashboard appearance.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">

                  <button className="border-2 border-indigo-600 rounded-2xl p-5 text-left bg-white">
                    <div className="h-24 rounded-xl bg-slate-100 mb-4"></div>

                    <p className="font-semibold text-slate-800">
                      Light Mode
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      Clean and bright interface
                    </p>
                  </button>

                  <button className="border border-slate-200 rounded-2xl p-5 text-left">
                    <div className="h-24 rounded-xl bg-slate-900 mb-4"></div>

                    <p className="font-semibold text-slate-800">
                      Dark Mode
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      Comfortable dark interface
                    </p>
                  </button>

                </div>

              </div>

            </div>
          )}

          {/* Save Button */}
          <div className="border-t border-slate-200 p-5 flex justify-end">

            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              <Save size={18} />
              Save Changes
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}


/* ---------------- Components ---------------- */

function SectionHeader({
  icon: Icon,
  title,
  description,
}) {
  return (
    <div className="flex items-center gap-4">

      <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
        <Icon className="text-indigo-600" size={23} />
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-800">
          {title}
        </h2>

        <p className="text-sm text-slate-400 mt-1">
          {description}
        </p>
      </div>

    </div>
  );
}


function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
  disabled = false,
}) {
  return (
    <div>

      <label className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
      </label>

      <div className="relative">

        {Icon && (
          <Icon
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
        )}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full border border-slate-200 rounded-xl py-3 pr-4 ${
            Icon ? "pl-11" : "pl-4"
          } outline-none focus:ring-2 focus:ring-indigo-500 ${
            disabled ? "bg-slate-100 cursor-not-allowed" : ""
          }`}
        />

      </div>
    </div>
  );
}


function ToggleSetting({
  title,
  description,
  name,
  checked,
  onChange,
  disabled = false,
}) {
  return (
    <div className="flex items-center justify-between gap-5 border border-slate-200 rounded-2xl p-5">

      <div>
        <h3 className="font-semibold text-slate-800">
          {title}
        </h3>

        <p className="text-sm text-slate-400 mt-1">
          {description}
        </p>
      </div>

      <label
        className={`relative inline-flex items-center ${
          disabled ? "opacity-50" : "cursor-pointer"
        }`}
      >

        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="sr-only peer"
        />

        <div className="w-12 h-6 bg-slate-300 rounded-full peer-checked:bg-indigo-600 transition"></div>

        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-6"></div>

      </label>

    </div>
  );
}

export default Settings;