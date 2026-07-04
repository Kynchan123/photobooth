import React from "react";

export default function PartnerPreview({ users }) {
  return (
    <div className="bg-[#1a1a2a] px-4 py-2 rounded-full text-sm flex items-center gap-2">
      <div
        className={`w-2 h-2 rounded-full ${
          users > 1 ? "bg-green-400" : "bg-gray-500"
        }`}
      />
      {users > 1 ? "Partner connected" : "Waiting for partner..."}
    </div>
  );
}
