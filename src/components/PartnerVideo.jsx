import React, { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import { useSocket } from "../context/SocketContext";

export default function PartnerVideo({ roomId }) {
  const socket = useSocket();
  const webcamRef = useRef(null);

  const [partnerFrame, setPartnerFrame] = useState(null);

  useEffect(() => {
    if (!socket) return;

    const interval = setInterval(() => {
      if (webcamRef.current) {
        const frame = webcamRef.current.getScreenshot();

        socket.emit("video-frame", {
          roomId,
          frame,
        });
      }
    }, 300);

    socket.on("receive-frame", ({ frame }) => {
      setPartnerFrame(frame);
    });

    return () => {
      clearInterval(interval);
      socket.off("receive-frame");
    };
  }, [socket, roomId]);

  return (
    <div className="flex gap-3 items-center">
      {/* Local */}
      <div className="flex flex-col items-center gap-1">
        <p className="text-xs text-gray-400">You</p>
        <Webcam
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          className="w-[140px] h-[100px] rounded-lg"
        />
      </div>

      {/* Partner */}
      <div className="flex flex-col items-center gap-1">
        <p className="text-xs text-gray-400">Partner</p>

        {partnerFrame ? (
          <img
            src={partnerFrame}
            className="w-[140px] h-[100px] rounded-lg object-cover"
          />
        ) : (
          <div className="w-[140px] h-[100px] bg-[#1a1a2a] rounded-lg flex items-center justify-center text-xs text-gray-500">
            Waiting...
          </div>
        )}
      </div>
    </div>
  );
}
