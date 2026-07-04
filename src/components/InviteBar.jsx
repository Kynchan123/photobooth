import React, { useState } from "react";

export default function InviteBar({ roomId }) {
  const [copied, setCopied] = useState(false);

  const roomUrl = `${window.location.origin}/room/${roomId}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(roomUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="bg-[#1a1a2a] px-4 py-3 rounded-xl flex items-center justify-between w-full max-w-md">
      <div className="flex flex-col">
        <p className="text-xs text-gray-400">Invite link</p>
        <p className="text-sm text-white truncate max-w-[180px]">{roomUrl}</p>
      </div>

      <button
        onClick={copyLink}
        className="bg-primary px-3 py-1 rounded-lg text-sm font-semibold"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}
