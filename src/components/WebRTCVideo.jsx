import React, { useEffect, useRef, useState } from "react";
import Peer from "simple-peer";
import { useSocket } from "../context/SocketContext";

export default function WebRTCVideo({ roomId }) {
  const socket = useSocket();

  const myVideo = useRef();
  const partnerVideo = useRef();

  const [peer, setPeer] = useState(null);

  useEffect(() => {
    if (!socket) return;

    navigator.mediaDevices
      .getUserMedia({ video: true, audio: false })
      .then((stream) => {
        myVideo.current.srcObject = stream;

        socket.on("user-joined", (partnerId) => {
          const p = new Peer({
            initiator: true,
            trickle: false,
            stream,
          });

          p.on("signal", (data) => {
            socket.emit("signal", {
              roomId,
              signal: data,
              to: partnerId,
            });
          });

          p.on("stream", (partnerStream) => {
            partnerVideo.current.srcObject = partnerStream;
          });

          setPeer(p);
        });

        socket.on("signal", ({ signal }) => {
          const p = new Peer({
            initiator: false,
            trickle: false,
            stream,
          });

          p.signal(signal);

          p.on("signal", (data) => {
            socket.emit("signal", {
              roomId,
              signal: data,
            });
          });

          p.on("stream", (partnerStream) => {
            partnerVideo.current.srcObject = partnerStream;
          });

          setPeer(p);
        });
      });

    return () => {
      socket.off("user-joined");
      socket.off("signal");
    };
  }, [socket, roomId]);

  return (
    <div className="flex gap-3">
      <video ref={myVideo} autoPlay muted className="w-[140px] rounded-lg" />
      <video ref={partnerVideo} autoPlay className="w-[140px] rounded-lg" />
    </div>
  );
}
