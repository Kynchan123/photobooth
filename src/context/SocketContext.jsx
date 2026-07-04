import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const s = io("http://localhost:3001", {
      transports: ["websocket"],
      forceNew: true,
    });

    s.on("connect", () => {
      console.log("connected:", s.id);
    });

    s.on("connect_error", (err) => {
      console.log("socket error:", err.message);
    });

    setSocket(s);

    return () => s.disconnect();
  }, []);

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};
