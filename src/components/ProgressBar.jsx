import React from "react";

export default function ProgressBar({ current, total }) {
  const percent = Math.min((current / total) * 100, 100);

  return (
    <div className="w-full max-w-md">
      <div className="flex justify-between text-xs text-gray-400 mb-1">
        <span>Progress</span>
        <span>
          {current}/{total}
        </span>
      </div>

      <div className="w-full h-2 bg-[#1a1a2a] rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
