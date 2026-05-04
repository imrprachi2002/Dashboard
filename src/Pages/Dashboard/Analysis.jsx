import React from "react";
import Card from "../../components/Card";
import { Mail, Cloud, FileText, Share2, MoreHorizontal, FileArchive, FileJson } from "lucide-react";

function Analysis() {
  return (
    <div>

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">

        {/* LEFT */}
        <div>
          <p className="text-sm text-gray-500 mb-1">
            <span className="text-danger">Home</span> / Dashboard
          </p>

          <h1 className="text-2xl font-semibold text-gray-800">
            Welcome back, Allie!
          </h1>

          <p className="text-sm text-gray-500">
            You have 12 new messages and 7 new notifications.
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex items-center mt-4 md:mt-0">
          <div className="flex items-center rounded-xl overflow-hidden border bg-white shadow-sm">

            <div className="px-4 py-2 text-sm text-gray-700 whitespace-nowrap">
              04/12/2023 - 04/01/2024
            </div>

            <div className="flex items-center bg-[#6C757D] text-white">
              <button className="px-3 py-2 hover:bg-[#8A9197] transition">
                <Mail size={16} />
              </button>
              <button className="px-3 py-2 hover:bg-[#8A9197] transition">
                <Cloud size={16} />
              </button>
              <button className="px-3 py-2 hover:bg-[#8A9197] transition">
                <FileText size={16} />
              </button>
              <button className="px-3 py-2 hover:bg-[#8A9197] transition">
                <Share2 size={16} />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <Card title="NEW EMPLOYEE" value="51" percent="13%" subtitle="Analytics for last week" color="bg-red-400" />
        <Card title="EXPENSE" value="$3,251" percent="13%" subtitle="Analytics for last week" color="bg-red-500" />
        <Card title="REVENUE" value="$18,925" percent="78%" subtitle="Analytics for last week" color="bg-green-500" />
        <Card title="NEW LEADS" value="125" percent="55%" subtitle="Analytics for last week" color="bg-yellow-400" />

      </div>

      {/* NEW SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">

        {/* LEFT CARD */}
        <div className="lg:col-span-1">
          <div className="
            h-full rounded-2xl px-8 py-10 text-white
            bg-gradient-to-br from-[#5B3A8E] to-[#D64C6B]
            border-2 border-dashed border-white/30
            flex flex-col items-center text-center
          ">
            <h2 className="text-2xl md:text-[26px] font-semibold mb-5 tracking-tight">
              Welcome Back, Chris!!
            </h2>

            <p className="text-[14px] leading-6 text-white/90 max-w-xs">
              <span className="font-semibold">Need help?</span>{" "}
              Check out the documentation of Luno Admin. It includes tons of{" "}
              <span className="font-semibold">
                Widgets, Components, and Elements
              </span>{" "}
              with easy-to-follow documentation.
            </p>

            <button className="
              mt-8 bg-white/95 text-gray-700 px-6 py-2.5 rounded-lg
              text-[14px] font-medium shadow-sm hover:bg-white transition
            ">
              Visit Documentation
            </button>
          </div>
        </div>

        {/* CHART */}
        <div className="lg:col-span-2 bg-white rounded-xl p-4 border">

          <div className="flex w-full h-[280px]">

            {/* Y AXIS */}
            <div className="flex flex-col justify-between text-[10px] text-gray-400 pr-2">
              {[100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 0].map((val) => (
                <span key={val}>{val}</span>
              ))}
            </div>

            {/* BARS */}
            <div className="flex-1 flex items-end justify-between border-l border-gray-200 pl-3">

              {[
                [20, 40, 40], [10, 20, 50], [50, 30, 10], [30, 50, 20],
                [40, 20, 20], [30, 20, 50], [50, 20, 10], [60, 10, 15],
                [5, 15, 60], [20, 40, 5], [30, 40, 20], [20, 50, 30],
              ].map((vals, i) => (
                <div key={i} className="flex flex-col items-center flex-1">

                  <div className="w-6 flex flex-col justify-end">
                    <div style={{ height: `${vals[0]}px` }} className="bg-[#c9c5bd]" />
                    <div style={{ height: `${vals[1]}px` }} className="bg-[#4b3b72]" />
                    <div style={{ height: `${vals[2]}px` }} className="bg-[#8e3a6d]" />
                  </div>

                  <span className="text-[10px] text-gray-400 mt-2">
                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}
                  </span>
                </div>
              ))}

            </div>
          </div>

          {/* LEGEND */}
          <div className="flex justify-center gap-6 mt-5 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-[#c9c5bd] rounded-full"></span> Income
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-[#4b3b72] rounded-full"></span> Expense
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-[#8e3a6d] rounded-full"></span> Revenue
            </span>
          </div>

        </div>
      </div>

      {/* ✅ ADDED SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">

        {/* SALES BY CATEGORY */}
        <div className="bg-white rounded-xl p-7 border border-dashed">

          {/* TITLE */}
          <h3 className="text-base font-semibold text-gray-700 mb-6">
            Sales by Category
          </h3>

          <div className="flex flex-col items-center">

            {/* DONUT CHART */}
            <div className="relative w-56 h-56">

              <svg viewBox="0 0 120 120" className="w-full h-full">

                {/* Background */}
                <circle
                  cx="60"
                  cy="60"
                  r="42"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="18"
                />

                {/* Grey (largest) */}
                <circle
                  cx="60"
                  cy="60"
                  r="42"
                  fill="none"
                  stroke="#AFA89F"
                  strokeWidth="18"
                  strokeDasharray="165 264"
                  strokeDashoffset="0"
                  transform="rotate(-90 60 60)"
                />

                {/* Purple */}
                <circle
                  cx="60"
                  cy="60"
                  r="42"
                  fill="none"
                  stroke="#4B3B72"
                  strokeWidth="18"
                  strokeDasharray="75 264"
                  strokeDashoffset="-165"
                  transform="rotate(-90 60 60)"
                />

                {/* Pink */}
                <circle
                  cx="60"
                  cy="60"
                  r="42"
                  fill="none"
                  stroke="#8E3A6D"
                  strokeWidth="18"
                  strokeDasharray="24 264"
                  strokeDashoffset="-240"
                  transform="rotate(-90 60 60)"
                />

              </svg>

              {/* CENTER TEXT */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-sm text-[#373D3F]">Total</span>
                <span className="text-2xl text-[#373D3F]">100</span> {/* ❌ no font-semibold */}
              </div>
            </div>

            {/* LEGEND */}
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-gray-500">

              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 bg-[#AFA89F] rounded-full"></span>
                series-1
              </span>

              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 bg-[#4B3B72] rounded-full"></span>
                series-2
              </span>

              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 bg-[#8E3A6D] rounded-full"></span>
                series-3
              </span>

            </div>

          </div>
        </div>

        {/* MY WALLET */}
        <div className="bg-white rounded-xl border border-dashed p-6">

          {/* TITLE */}
          <h3 className="text-[17px] font-medium text-gray-700 mb-5">
            My Wallet
          </h3>

          {/* MAIN BALANCE */}
          <p className="text-[26px] font-normal text-gray-800 mb-2">
            0.0386245 BTC
          </p>

          <p className="text-[14px] text-gray-500 mb-5">
            Available BTC{" "}
            <span className="text-purple-600 cursor-pointer hover:text-danger transition">
              View Account
            </span>
          </p>

          {/* BUY */}
          <div className="mb-5">
            <p className="text-[13.5px] text-gray-400 uppercase mb-1 tracking-wide">
              Buy This Month
            </p>
            <p className="text-[19px] font-normal text-gray-800">
              3.0675432 BTC
            </p>
          </div>

          {/* SELL */}
          <div className="mb-6">
            <p className="text-[13.5px] text-gray-400 uppercase mb-1 tracking-wide">
              Sell This Month
            </p>
            <p className="text-[19px] font-normal text-gray-800">
              2.0345618 BTC
            </p>
          </div>

          {/* DOTTED LINE */}
          <div className="border-t border-dashed border-gray-300 mb-4"></div>

          {/* BUTTONS */}
          <div className="flex gap-3">
            <button className="flex-1 bg-[#6C757D] text-white py-2.5 rounded-md text-[14px] hover:bg-[#5a6268] transition">
              Buy
            </button>

            <button className="flex-1 border border-gray-400 text-gray-700 py-2.5 rounded-md text-[14px] hover:bg-[#6C757D] hover:text-white transition">
              Sell
            </button>
          </div>

        </div>

        {/* DOWNLOADS */}
        <div className="bg-white rounded-xl border border-dashed p-6">

          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[18px] font-medium text-gray-700">
              Downloads
            </h3>

            <button className="w-8 h-8 flex items-center justify-center rounded-md text-gray-400 hover:text-gray-700 transition">
              <MoreHorizontal size={18} />
            </button>
          </div>

          {/* FILE LIST */}
          {[
            { name: "LUNO_admin.zip", progress: "45%", icon: <FileArchive size={18} /> },
            { name: "reposrt_2020.pdf", progress: "70%", icon: <FileText size={18} /> },
            { name: "package.json", progress: "15%", icon: <FileJson size={18} /> },
            { name: "bootstrap.min.css", progress: "85%", icon: <FileText size={18} /> },
          ].map((file, i) => (
            <div key={i} className="flex items-center gap-4 mb-5">

              {/* ICON */}
              <div className="w-11 h-11 bg-[#F3F1F9] rounded-lg flex items-center justify-center text-[#4C3575]">
                {file.icon}
              </div>

              {/* CONTENT */}
              <div className="flex-1">
                <p className="text-[15px] text-gray-700 mb-2">
                  {file.name}
                </p>

                {/* PROGRESS BAR */}
                <div className="w-full h-[6px] bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#4C3575] rounded-full"
                    style={{ width: file.progress }}
                  ></div>
                </div>
              </div>

            </div>
          ))}

          {/* FOOTER */}
          <p className="text-[14px] text-gray-400 mt-3">
            Showing 4 out of 24 downloads.
          </p>

        </div>

        {/* REPORTS OVERVIEW */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-dashed p-8 mt-6 w-full">

          {/* HEADER */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[18px] font-medium text-gray-700">
              Reports overview
            </h3>

            <button className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500">
              <MoreHorizontal size={18} />
            </button>
          </div>

          {/* TOTAL */}
          <h2 className="text-[24px] font-bold text-[#363535] mb-5">
            $7,431.14 USD
          </h2>

          {/* PROGRESS BAR */}
          <div className="w-full h-[10px] bg-gray-200 rounded-full overflow-hidden flex">
            <div className="bg-[#B8B1A9]" style={{ width: "18%" }}></div>
            <div className="bg-[#4B3B72]" style={{ width: "32%" }}></div>
            <div className="bg-[#8E3A6D]" style={{ width: "22%" }}></div>
            <div className="bg-gray-300" style={{ width: "28%" }}></div>
          </div>

          {/* SCALE */}
          <div className="flex justify-between text-[13px] text-gray-400 mt-2 mb-6">
            <span>0%</span>
            <span>100%</span>
          </div>

          {/* TABLE WRAPPER */}
          <div className="relative border-t border-dashed border-gray-300 mt-4">

            {/* FIXED DIVIDERS */}
            <div className="absolute top-0 bottom-0 left-[60%] w-px border-l border-dashed border-gray-300"></div>
            <div className="absolute top-0 bottom-0 left-[85%] w-px border-l border-dashed border-gray-300"></div>

            {[
              {
                label: "Gross value",
                value: "$3,500.71",
                color: "#B8B1A9",
                badge: "+12.1%",
                badgeColor: "bg-green-600 text-white",
              },
              {
                label: "Net volume from sales",
                value: "$2,980.45",
                color: "#4B3B72",
                badge: "+6.9%",
                badgeColor: "bg-yellow-400 text-black",
              },
              {
                label: "New volume from sales",
                value: "$950.00",
                color: "#8E3A6D",
                badge: "-1.5%",
                badgeColor: "bg-red-500 text-white",
              },
              {
                label: "Other",
                value: "32",
                color: "#ec4899",
                badge: "1.9%",
                badgeColor: "bg-green-600 text-white",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`
        grid grid-cols-[60%_25%_15%] items-center
        ${i !== 3 ? "border-b border-dashed border-gray-300 py-4" : "py-3"}
      `}
              >

                {/* TEXT */}
                <div className="flex items-center gap-3 text-gray-700 text-[16px] pl-8 pr-6">
                  <span
                    className="w-3.5 h-3.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></span>
                  {item.label}
                </div>

                {/* VALUE */}
                <div className="text-[16px] text-gray-700 px-6">
                  {item.value}
                </div>

                {/* PERCENT */}
                <div className="flex justify-end pr-8 pl-6">
                  <span className={`text-[13px] px-3 py-[4px] rounded ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>

      {/* FOOTER */}
      <div className="mt-10 border-t border-gray-200 pt-4 px-8">

        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 gap-3">

          {/* LEFT */}
          <p>© 2026 Luno, All Rights Reserved.</p>

          {/* CENTER */}
          <p className="tracking-widest text-gray-400 font-semibold">
            LU<span className="text-pink-500">N</span>O
          </p>

          {/* RIGHT */}
          <div className="flex items-center gap-5">
            <span className="cursor-pointer hover:text-gray-700 transition">
              Portfolio
            </span>
            <span className="cursor-pointer hover:text-gray-700 transition">
              License
            </span>
            <span className="cursor-pointer hover:text-gray-700 transition">
              Support
            </span>
            <span className="cursor-pointer hover:text-gray-700 transition">
              FAQs
            </span>
          </div>

        </div>

      </div>


    </div>
  );
}

export default Analysis;