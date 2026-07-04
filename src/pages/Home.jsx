import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { Link } from "react-router-dom";
export default function Home() {
  const navigate = useNavigate();
  const [joinCode, setJoinCode] = useState("");

  const createRoom = () => {
    const roomId = uuidv4().slice(0, 6);
    navigate(`/room/${roomId}`);
  };

  const joinRoom = () => {
    if (!joinCode.trim()) return;
    navigate(`/room/${joinCode.trim()}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-[#151525] p-6 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-2 text-center">Virtual Booth</h1>
        <p className="text-gray-400 text-center mb-6">
          Create or join a room to start a photo session
        </p>

        <button
          onClick={createRoom}
          className="w-full bg-primary hover:opacity-90 transition py-3 rounded-xl font-semibold mb-4"
        >
          Create Room
        </button>

        <div className="flex gap-2">
          <input
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value)}
            placeholder="Enter room code"
            className="flex-1 px-3 py-2 rounded-lg bg-[#0F0F1A] border border-gray-700 outline-none"
          />
          <button
            onClick={joinRoom}
            className="bg-secondary px-4 rounded-lg font-semibold"
          >
            Join
          </button>
        </div>
      </div>
    </div>
  );
}
