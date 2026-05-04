import React from "react";

function Card({ title, value, percent, subtitle, color }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-dashed relative">

      {/* Title */}
      <div className="flex justify-between items-center mb-3">
        <p className="text-sm text-gray-500">{title}</p>
        <div className="text-xl text-purple-500">📊</div>
      </div>

      {/* Value */}
      <h2 className="text-2xl font-semibold text-gray-800">
        {value}
        <span className="text-sm text-gray-500 ml-2">↑ {percent}</span>
      </h2>

      {/* Subtitle */}
      <p className="text-sm text-gray-400 mt-1">{subtitle}</p>

      {/* Bottom Line */}
      <div className={`absolute bottom-0 left-0 h-1 w-full ${color}`}></div>

    </div>
  );
}

export default Card;