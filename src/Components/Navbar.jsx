import React, { useState } from "react";
import {
  Search,
  Bell,
  Maximize,
  Globe,
  Moon,
  Settings,
  Menu,
  User,
  CreditCard,
  Users,
  Calendar,
  Tag,
} from "lucide-react";

function Navbar({ setMobileOpen, collapsed, setCollapsed }) {
  const [openProfile, setOpenProfile] = useState(false);
  const [openLang, setOpenLang] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);

  return (
    <div
      className={`
    fixed top-0 h-16 bg-light border-b flex items-center justify-between px-4 md:px-6 z-40
    ${collapsed ? "lg:left-20" : "lg:left-72"}
    left-0 right-0
  `}
    >

      {/* LEFT */}
      <div className="flex items-center gap-3">

        {/* Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex w-8 h-8 bg-purple-200 rounded-full items-center justify-center"
        >
          <span className="font-bold text-purple-700">
            {collapsed ? "→" : "←"}
          </span>
        </button>

        {/* Logo */}
        <h1 className="text-lg md:text-xl font-semibold text-gray-700">
          LU<span className="text-danger">N</span>O
        </h1>
      </div>

      {/* SEARCH */}
      <div className="hidden md:flex items-center bg-white border rounded-md px-4 py-2 w-[40%] shadow-sm">
        <Search size={16} className="text-gray-400" />
        <input
          type="text"
          placeholder="Enter your search key word"
          className="ml-2 w-full outline-none text-sm bg-transparent"
        />
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3 md:gap-5 text-gray-600">

        {/* 🔔 NOTIFICATION DROPDOWN */}
        <div
          className="relative"
          onMouseEnter={() => window.innerWidth >= 768 && setOpenNotification(true)}
          onMouseLeave={() => window.innerWidth >= 768 && setOpenNotification(false)}
        >
          <Bell
            size={18}
            className="cursor-pointer hover:text-danger"
            onClick={() => setOpenNotification(!openNotification)}
          />

          <div
            className={`
                absolute top-full mt-2
                left-1/2 -translate-x-1/2
                md:left-auto md:right-0 md:translate-x-0

                w-[90vw] max-w-sm md:w-80
                bg-white rounded-xl shadow-lg overflow-hidden z-50

                transition-all duration-200 ease-out
                ${openNotification
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"}
             `}
          >
            {/* HEADER */}
            <div className="flex justify-between items-center px-4 py-3 border-b">
              <p className="font-medium text-gray-700">Notifications Center</p>
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                14
              </span>
            </div>

            {/* TABS */}
            <div className="flex text-sm text-gray-500 border-b">
              <span className="flex-1 text-center py-2 text-danger border-b-2 border-purple-700">
                Message
              </span>
              <span className="flex-1 text-center py-2 hover:text-danger cursor-pointer">
                Events
              </span>
              <span className="flex-1 text-center py-2 hover:text-danger cursor-pointer">
                Logs
              </span>
            </div>

            {/* LIST */}
            <div className="max-h-64 overflow-y-auto">
              {[
                {
                  name: "Olive Tree",
                  msg: "making it over 2000 years old",
                  time: "13MIN",
                },
                {
                  name: "Del Phineum",
                  msg: "There are many variations of passages",
                  time: "1HR",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 px-4 py-3 border-b hover:bg-gray-50"
                >
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>

                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-700">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">{item.msg}</p>
                  </div>

                  <span className="text-xs text-gray-400">{item.time}</span>
                </div>
              ))}
            </div>

            {/* FOOTER */}
            <div className="bg-purple-700 text-white text-center py-3 text-sm cursor-pointer hover:bg-purple-800">
              View all notifications
            </div>
          </div>
        </div>
        <Maximize size={18} className="hidden md:block cursor-pointer hover:text-danger" />

        {/* 🌍 LANGUAGE DROPDOWN */}
        <div
          className="relative"
          onMouseEnter={() => setOpenLang(true)}
          onMouseLeave={() => setOpenLang(false)}
        >
          <Globe className="cursor-pointer hover:text-danger" size={18} />

          <div
            className={`
              absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-lg overflow-hidden z-50
              transition-all duration-200 ease-out
              ${openLang
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"}
            `}
          >
            <div className="py-2 text-gray-700">

              {[
                "🇬🇧 UK English",
                "🇺🇸 US English",
                "🇩🇪 Germany",
                "🇮🇳 Hindi",
                "🇸🇦 Saudi Arabia",
              ].map((lang, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100 transition"
                >
                  {lang}
                </div>
              ))}

            </div>
          </div>
        </div>

        <Moon size={18} className="cursor-pointer hover:text-danger" />

        {/* PROFILE */}
        <div
          className="relative"
          onMouseEnter={() => setOpenProfile(true)}
          onMouseLeave={() => setOpenProfile(false)}
        >
          <img
            src="https://i.pravatar.cc/40"
            className="w-8 h-8 rounded-full cursor-pointer"
            alt="profile"
          />

          <div
            className={`
              absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-lg overflow-hidden z-50
              transition-all duration-200 ease-out
              ${openProfile
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"}
            `}
          >
            {/* USER INFO */}
            <div className="p-4 border-b">
              <p className="font-medium text-gray-800">Allie Grater</p>
              <p className="text-sm text-gray-500">alliegrater@luno.com</p>
            </div>

            {/* MENU */}
            <div className="py-2 text-gray-700">

              <div className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                <User size={16} /> My Profile
              </div>

              <div className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                <Settings size={16} /> Settings
              </div>

              <div className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                <CreditCard size={16} /> Billing
              </div>

              <div className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                <Users size={16} /> Manage Team
              </div>

              <div className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                <Calendar size={16} /> My Events
              </div>

              <div className="flex items-center gap-3 px-4 py-2 cursor-pointer">
                <Tag size={16} /> Support Ticket
              </div>

            </div>

            {/* SIGN OUT */}
            <div className="bg-danger text-white text-center py-3 font-medium cursor-pointer">
              SIGN OUT
            </div>
          </div>
        </div>

        <Settings size={18} className="cursor-pointer hover:text-danger" />

        {/* MOBILE MENU */}
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden"
        >
          <Menu size={22} />
        </button>

      </div>
    </div>
  );
}

export default Navbar;