import React, { useState } from "react";
import {
  LayoutDashboard,
  AppWindow,
  Layers,
  FileText,
  Shield,
  Menu,
  ChevronDown,
  ChevronRight,
  Plus,
  FileBox,
  LayoutGrid,
  BookOpen,
  ClipboardList,
  Calendar,
  MessageSquare,
  MessageCircle,
  Power,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

function Sidebar({ mobileOpen, setMobileOpen, collapsed }) {
  const [openDashboard, setOpenDashboard] = useState(true);
  const [openProject, setOpenProject] = useState(false);
  const [selectedProject, setSelectedProject] = useState("Select Project");

  const projects = [
    "Select Project",
    "Luno University",
    "Book Manager",
    "Luno Sass App",
  ];

  const [openApplications, setOpenApplications] = useState(false);
  const [openMorePages, setOpenMorePages] = useState(false);
  const [openAccount, setOpenAccount] = useState(false);
  const [openAuth, setOpenAuth] = useState(false);
  const [openMenuLevel, setOpenMenuLevel] = useState(false);
  const [openLevel1, setOpenLevel1] = useState(false);
  const [openLevel2, setOpenLevel2] = useState(false);

  const closeSidebar = () => {
    if (setMobileOpen) setMobileOpen(false);
  };

  const itemClass = `flex items-center ${collapsed ? "justify-center" : "gap-3"
    }`;


  return (
    <>
      {/* BACKDROP */}
      {mobileOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`
          fixed top-0 left-0 z-50 h-screen
          bg-light border-r flex flex-col
          transform transition-all duration-300 ease-in-out
          ${collapsed ? "lg:w-20" : "lg:w-72"}
          w-72 max-w-[85vw]
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide scrollbar-hover">

          {/* HEADER */}
          <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between"} mb-6`}>
            {!collapsed && (
              <h1 className="text-lg font-semibold text-dark">
                LUNO <span className="font-normal">Admin</span>
              </h1>
            )}

            <button
              onClick={closeSidebar}
              className="lg:hidden w-8 h-8 flex items-center justify-center text-gray-600"
            >
              <X size={18} />
            </button>
          </div>

          {/* PROJECT */}
          {!collapsed && (
            <div className="flex items-center gap-2 mb-6">

              {/* CUSTOM DROPDOWN */}
              <div className="relative flex-1">
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenProject(!openProject);
                  }}
                  className="px-4 py-2 rounded-full border bg-white text-sm cursor-pointer flex justify-between items-center"
                >
                  <span>{selectedProject}</span>
                  <ChevronDown size={16} />
                </div>

                {/* DROPDOWN LIST */}
                <div
                  className={`
          absolute left-0 mt-2 w-full bg-white border rounded-md shadow-md overflow-hidden z-50
          transition-all duration-200
          ${openProject ? "block" : "hidden"}
        `}
                >
                  {projects.map((project, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        setSelectedProject(project);
                        setOpenProject(false);
                      }}
                      className={`
              px-4 py-2 text-sm cursor-pointer
              hover:bg-blue-500 hover:text-white
              ${selectedProject === project ? "bg-blue-600 text-white" : ""}
            `}
                    >
                      {project}
                    </div>
                  ))}
                </div>
              </div>

              {/* PLUS BUTTON */}
              <button className="w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center">
                <Plus size={16} />
              </button>

            </div>
          )}

          {/* MAIN */}
          {!collapsed && (
            <p className="text-xs text-gray-500 mb-3">MAIN</p>
          )}

          {/* ALL MENUS */}
          <div className="space-y-5">

            {/* DASHBOARD */}
            <div>
              <div
                onClick={() => setOpenDashboard(!openDashboard)}
                className="flex items-center justify-between py-2 cursor-pointer"
              >
                <div className={itemClass}>
                  <LayoutDashboard size={20} className="text-danger" />
                  {!collapsed && (
                    <span className="text-base text-danger">
                      My Dashboard
                    </span>
                  )}
                </div>

                {!collapsed &&
                  (openDashboard ? (
                    <ChevronDown size={18} />
                  ) : (
                    <ChevronRight size={18} />
                  ))}
              </div>

              {openDashboard && !collapsed && (
                <div className="ml-5 border-l border-danger pl-4 space-y-3">
                  <NavLink
                    to="/"
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      `block text-base ${isActive ? "text-danger" : "text-gray-700 hover:text-danger"
                      }`
                    }
                  >
                    Analysis
                  </NavLink>

                  <NavLink
                    to="/wallet"
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      `block text-base ${isActive ? "text-danger" : "text-gray-700 hover:text-danger"
                      }`
                    }
                  >
                    My Wallet
                  </NavLink>

                  <NavLink
                    to="/iot"
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      `block text-base ${isActive ? "text-danger" : "text-gray-700 hover:text-danger"
                      }`
                    }
                  >
                    Smart IOT
                  </NavLink>
                </div>
              )}
            </div>

            {/* APPLICATIONS */}
            <div>
              <div
                onClick={() => setOpenApplications(!openApplications)}
                className="flex items-center justify-between cursor-pointer text-gray-700 hover:text-danger"
              >
                <div className={itemClass}>
                  <AppWindow size={20} />
                  {!collapsed && "Applications"}
                </div>

                {!collapsed &&
                  (openApplications ? (
                    <ChevronDown size={18} />
                  ) : (
                    <ChevronRight size={18} />
                  ))}
              </div>

              {/* SUB MENU */}
              {openApplications && !collapsed && (
                <div className="ml-5 border-l border-danger pl-4 mt-2 space-y-3">
                  {[
                    "Calendar",
                    "Email App",
                    "Chat App",
                    "Campaigns",
                    "Social App",
                    "File Manager",
                    "Todo App",
                    "Contact",
                    "Task",
                    "Project List",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="text-gray-700 cursor-pointer hover:text-danger transition text-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* MORE PAGES */}
            <div>
              <div
                onClick={() => setOpenMorePages(!openMorePages)}
                className="flex items-center justify-between cursor-pointer text-gray-700 hover:text-danger"
              >
                <div className={itemClass}>
                  <Layers size={20} />
                  {!collapsed && "More Pages"}
                </div>

                {!collapsed &&
                  (openMorePages ? (
                    <ChevronDown size={18} />
                  ) : (
                    <ChevronRight size={18} />
                  ))}
              </div>

              {/* SUB MENU */}
              {openMorePages && !collapsed && (
                <div className="ml-5 border-l border-danger pl-4 mt-2 space-y-3">
                  {[
                    "My Profile",
                    "Bookmarks",
                    "Timeline",
                    "Image Gallery",
                    "Pricing",
                    "Teams Board",
                    "Support Ticket",
                    "FAQs",
                    "Search Page",
                    "Footers",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="text-gray-700 cursor-pointer hover:text-danger transition text-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ACCOUNT */}
            <div>
              <div
                onClick={() => setOpenAccount(!openAccount)}
                className="flex items-center justify-between cursor-pointer text-gray-700 hover:text-danger"
              >
                <div className={itemClass}>
                  <FileText size={20} />
                  {!collapsed && "Account"}
                </div>

                {!collapsed &&
                  (openAccount ? (
                    <ChevronDown size={18} />
                  ) : (
                    <ChevronRight size={18} />
                  ))}
              </div>

              {/* SUB MENU */}
              {openAccount && !collapsed && (
                <div className="ml-5 border-l border-danger pl-4 mt-2 space-y-3">
                  {[
                    "Setting",
                    "Invoice List",
                    "Create Invoice",
                    "Billing",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="text-gray-700 cursor-pointer hover:text-danger transition text-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* AUTHENTICATION */}
            <div>
              <div
                onClick={() => setOpenAuth(!openAuth)}
                className="flex items-center justify-between cursor-pointer text-gray-700 hover:text-danger"
              >
                <div className={itemClass}>
                  <Shield size={20} />
                  {!collapsed && "Authentication"}
                </div>

                {!collapsed &&
                  (openAuth ? (
                    <ChevronDown size={18} />
                  ) : (
                    <ChevronRight size={18} />
                  ))}
              </div>

              {/* SUB MENU */}
              {openAuth && !collapsed && (
                <div className="ml-5 border-l border-danger pl-4 mt-2 space-y-3">
                  {[
                    "404",
                    "Sign In",
                    "Sign Up",
                    "Forgot Password",
                    "2-Step Authentication",
                    "Lockscreen",
                    "Maintenance",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="text-gray-700 cursor-pointer hover:text-danger transition text-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* MENU LEVEL */}
            <div>
              {/* MAIN */}
              <div
                onClick={() => setOpenMenuLevel(!openMenuLevel)}
                className="flex items-center justify-between cursor-pointer text-gray-700 hover:text-danger"
              >
                <div className={itemClass}>
                  <Menu size={20} />
                  {!collapsed && "Menu Level"}
                </div>

                {!collapsed &&
                  (openMenuLevel ? (
                    <ChevronDown size={18} />
                  ) : (
                    <ChevronRight size={18} />
                  ))}
              </div>

              {/* LEVEL 1 */}
              {openMenuLevel && !collapsed && (
                <div className="ml-5 border-l border-danger pl-4 mt-2 space-y-3">

                  {/* LEVEL 1 ITEM */}
                  <div>
                    <div
                      onClick={() => setOpenLevel1(!openLevel1)}
                      className="flex items-center justify-between cursor-pointer text-gray-700 hover:text-danger text-sm"
                    >
                      <span>Level 1</span>

                      {openLevel1 ? (
                        <ChevronDown size={16} />
                      ) : (
                        <ChevronRight size={16} />
                      )}
                    </div>

                    {/* LEVEL 2 */}
                    {openLevel1 && (
                      <div className="ml-5 border-l border-gray-300 pl-4 mt-2 space-y-2">

                        <div
                          onClick={() => setOpenLevel2(!openLevel2)}
                          className="flex items-center justify-between cursor-pointer text-gray-700 hover:text-danger text-sm"
                        >
                          <span>Level 2</span>

                          {openLevel2 ? (
                            <ChevronDown size={14} />
                          ) : (
                            <ChevronRight size={14} />
                          )}
                        </div>

                        {/* LEVEL 3 */}
                        {openLevel2 && (
                          <div className="ml-5 border-l border-gray-300 pl-4 mt-2 space-y-2">
                            <div className="text-gray-700 hover:text-danger cursor-pointer text-sm">
                              Level 3
                            </div>
                          </div>
                        )}

                      </div>
                    )}
                  </div>

                  {/* SECOND LEVEL 1 ITEM */}
                  <div className="text-gray-700 hover:text-danger cursor-pointer text-sm">
                    Level 1
                  </div>

                </div>
              )}
            </div>

          </div>

          
          {/* RESOURCES */}
          <div className="mt-8">
            {!collapsed && (
              <p className="text-xs text-gray-500 mb-3">RESOURCES</p>
            )}

            <div className="space-y-4 text-gray-700">
              {[
                [FileBox, "Modals Popups"],
                [LayoutGrid, "Widgets"],
                [BookOpen, "Documentation"],
                [ClipboardList, "Changelog"],
              ].map(([Icon, label], i) => (
                <div
                  key={i}
                  className={`flex items-center ${collapsed ? "justify-center" : "gap-3"
                    } cursor-pointer hover:text-danger`}
                >
                  <Icon size={20} />
                  {!collapsed && <span className="text-base">{label}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* ICON BAR */}
          <div className="mt-6">
            <div
              className={`bg-gray-200 rounded-2xl ${collapsed
                ? "flex flex-col items-center py-4 gap-2"
                : "flex justify-between px-6 py-3"
                }`}
            >
              {[Calendar, MessageSquare, MessageCircle, Power].map((Icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-300 cursor-pointer"
                >
                  <Icon size={18} className="text-gray-600 hover:text-danger" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Sidebar;