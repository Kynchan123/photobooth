import React from "react";

export default function PhotoStrip({ photos }) {
  return (
    <div className="bg-white p-3 rounded-xl shadow-lg w-[260px]">
      {/* Header */}
      <div className="text-center mb-2">
        <p className="text-black font-bold text-sm tracking-wide">
          VIRTUAL BOOTH
        </p>
        <p className="text-gray-500 text-[10px]">captured moments</p>
      </div>

      {/* Photos */}
      <div className="flex flex-col gap-2">
        {photos.map((img, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-md border border-gray-200"
          >
            <img
              src={img}
              alt={`photo-${i}`}
              className="w-full h-[140px] object-cover"
            />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-3 text-center">
        <p className="text-[10px] text-gray-400">
          thank you for using virtual booth
        </p>
      </div>
    </div>
  );
}
