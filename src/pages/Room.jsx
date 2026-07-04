import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Webcam from "react-webcam";
import html2canvas from "html2canvas";
import { v4 as uuidv4 } from "uuid";

import { useSocket } from "../context/SocketContext";

import Countdown from "../components/Countdown";
import PhotoStrip from "../components/PhotoStrip";
import PartnerPreview from "../components/PartnerPreview";
import InviteBar from "../components/InviteBar";
import ShutterFlash from "../components/ShutterFlash";
import PartnerVideo from "../components/PartnerVideo";
import ProgressBar from "../components/ProgressBar";

import { shutterSound, countdownBeep } from "../utils/sounds";

export default function Room() {
  const { roomId } = useParams();
  const socket = useSocket();

  const webcamRef = useRef(null);
  const stripRef = useRef(null);

  const [flash, setFlash] = useState(false);
  const [users, setUsers] = useState(1);
  const [isHost, setIsHost] = useState(false);

  const [countdown, setCountdown] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [status, setStatus] = useState("waiting");

  const totalPhotos = 4;

  useEffect(() => {
    if (!socket || !roomId) return;

    const join = () => {
      socket.emit("join-room", roomId);
    };

    socket.on("connect", join);

    if (socket.connected) {
      join();
    }

    socket.on("user-joined", ({ users }) => {
      setUsers(users);
      if (users === 1) setIsHost(true);
    });

    socket.on("start-countdown", startCountdown);

    socket.on("photo-sync", capturePhoto);

    return () => {
      socket.off("connect", join);
      socket.off("user-joined");
      socket.off("start-countdown");
      socket.off("photo-sync");
    };
  }, [socket, roomId]);

  const startCountdown = () => {
    setStatus("shooting");

    let t = 3;
    setCountdown(t);
    countdownBeep.play();

    const interval = setInterval(() => {
      t -= 1;

      if (t <= 0) {
        clearInterval(interval);
        setCountdown(null);

        socket.emit("photo-taken", { roomId });
        capturePhoto();
      } else {
        setCountdown(t);
        countdownBeep.currentTime = 0;
        countdownBeep.play();
      }
    }, 1000);
  };

  const capturePhoto = () => {
    if (!webcamRef.current) return;

    setFlash(true);
    setTimeout(() => setFlash(false), 200);

    const image = webcamRef.current.getScreenshot();
    if (!image) return;

    shutterSound.play();

    setPhotos((prev) => {
      const updated = [...prev, image];
      if (updated.length >= totalPhotos) setStatus("done");
      return updated.slice(0, totalPhotos);
    });
  };

  const startSession = () => {
    if (!isHost) return;

    setPhotos([]);
    setStatus("ready");

    socket.emit("start-countdown", roomId);
  };

  const downloadStrip = async () => {
    const canvas = await html2canvas(stripRef.current);
    const link = document.createElement("a");
    link.download = `booth-${uuidv4().slice(0, 6)}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  if (!socket) return <div className="text-white">Connecting socket...</div>;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-4 gap-4">
      <ShutterFlash trigger={flash} />

      <h1>Room: {roomId}</h1>

      <InviteBar roomId={roomId} />
      <PartnerPreview users={users} />

      <ProgressBar current={photos.length} total={totalPhotos} />

      <Webcam
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        className="w-[320px] rounded-xl"
      />

      <Countdown value={countdown} />

      {isHost && (
        <button
          onClick={startSession}
          className="bg-purple-600 px-4 py-2 rounded"
        >
          Start
        </button>
      )}

      {status === "done" && (
        <button
          onClick={downloadStrip}
          className="bg-green-500 px-4 py-2 rounded"
        >
          Download
        </button>
      )}

      <div ref={stripRef}>
        <PhotoStrip photos={photos} />
      </div>

      <PartnerVideo roomId={roomId} />
    </div>
  );
}
