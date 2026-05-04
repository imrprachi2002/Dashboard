import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Analysis from "./pages/Dashboard/Analysis";
// import Wallet from "./pages/Dashboard/Wallet";
// import IoT from "./pages/Dashboard/IoT";

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex h-screen overflow-hidden">

        {/* Sidebar */}
        <Sidebar
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          collapsed={collapsed}
        />

        {/* Main Content */}
        <div
          className={`
          flex-1 bg-light h-[calc(100vh-64px)] mt-16 overflow-y-auto
          scrollbar-hide scrollbar-hover
          transition-all duration-300
          ${collapsed ? "lg:ml-20" : "lg:ml-72"}
        `}
        >

          {/* Navbar */}
          <Navbar
            setMobileOpen={setMobileOpen}
            collapsed={collapsed}
            setCollapsed={setCollapsed}
          />

          {/* Page Content */}
          <div className="p-4 md:p-6">
            <Routes>
              <Route path="/" element={<Analysis />} />
              {/* <Route path="/wallet" element={<Wallet />} />
              <Route path="/iot" element={<IoT />} /> */}
            </Routes>
          </div>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;