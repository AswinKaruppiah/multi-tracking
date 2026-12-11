import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { io } from "socket.io-client";

import useRecentRooms from "@/hooks/useRecentRooms";

// Our backend (crew_up-backend), from .env: the PC's Wi-Fi IP.
const API_URL = process.env.EXPO_PUBLIC_API_URL;

const RoomContext = createContext(null);

// Debug log for the room socket (shows in the Metro terminal): time, then
// the message.
const log = (...args) =>
  console.log(`[room] ${new Date().toISOString().slice(11, 23)}`, ...args);

// The room this phone is in, kept live over a socket. Read it with useRoom().
//   room        { code, members: [{ name, phone, host, isActive }] } or null
//   session     { code, name, phone } of the room we're in, or null (in
//               memory only; closing the app forgets it — rejoin from the
//               Room tab's recent rooms)
//   isHost      this phone created the room
//   connected   the socket is connected right now
//   createRoom({ name, phone }), joinRoom({ code, name, phone })
//               resolve to the room, or throw an Error for a toast
//   leaveRoom() leave and forget the room
export function RoomProvider({ children }) {
  // Not connected until we create or join a room.
  const [socket] = useState(() =>
    io(API_URL, { transports: ["websocket"], autoConnect: false }),
  );
  const [session, setSession] = useState(null);
  const [room, setRoom] = useState(null);
  const [connected, setConnected] = useState(false);
  const { addRoom } = useRecentRooms();

  // The socket callbacks below need the latest session.
  const sessionRef = useRef(session);
  const saveSession = useCallback((next) => {
    sessionRef.current = next;
    setSession(next);
  }, []);

  // Sends an event and waits for the reply. No reply in 10 s: the server
  // can't be reached.
  const send = useCallback(
    async (event, data) => {
      const started = Date.now();
      log(`send ${event}`, data, {
        connected: socket.connected,
        id: socket.id,
        inRoom: !!sessionRef.current,
      });
      socket.connect();
      const reply = await socket
        .timeout(10_000)
        .emitWithAck(event, data)
        .catch((error) => {
          log(`${event} TIMEOUT after ${Date.now() - started}ms`, {
            message: error?.message,
            connected: socket.connected,
            id: socket.id,
          });
          throw new Error("Can't reach the server. Check your connection.");
        });
      log(
        `${event} reply after ${Date.now() - started}ms`,
        reply.ok ? `ok ${reply.room.code}` : `error: ${reply.error}`,
      );
      if (!reply.ok) throw new Error(reply.error);
      return reply.room;
    },
    [socket],
  );

  const createRoom = useCallback(
    async ({ name, phone }) => {
      const created = await send("room:create", { name, phone });
      saveSession({ code: created.code, name, phone });
      setRoom(created);
      addRoom(created, phone);
      return created;
    },
    [send, saveSession, addRoom],
  );

  const joinRoom = useCallback(
    async ({ code, name, phone }) => {
      const joined = await send("room:join", { code, name, phone });
      saveSession({ code, name, phone });
      setRoom(joined);
      addRoom(joined, phone);
      return joined;
    },
    [send, saveSession, addRoom],
  );

  // Disconnecting is how the server knows we left.
  const leaveRoom = useCallback(() => {
    log("leave room", sessionRef.current?.code);
    saveSession(null);
    setRoom(null);
    socket.disconnect();
  }, [socket, saveSession]);

  useEffect(() => {
    let retry;

    // After a lost connection: back into the room we were in. The server may
    // still see us as online for a few seconds ("already in the room"), so
    // keep trying every 3 s until it lets us in.
    async function rejoin() {
      const current = sessionRef.current;
      if (!current) return;
      log("rejoin", current.code);
      try {
        setRoom(await send("room:join", current));
      } catch (error) {
        log("rejoin failed, retry in 3 s:", error.message);
        retry = setTimeout(rejoin, 3_000);
      }
    }

    const onConnect = () => {
      log("connected", socket.id);
      setConnected(true);
      rejoin();
    };
    const onDisconnect = (reason) => {
      log("disconnected:", reason);
      setConnected(false);
      clearTimeout(retry);
    };
    const onConnectError = (error) => log("connect_error:", error.message);
    const onMembers = (members) => {
      log(
        "members:",
        members.map((m) => `${m.name}${m.isActive ? "" : " (offline)"}`),
      );
      setRoom((r) => r && { ...r, members });
    };
    // The connection underneath the socket (reconnect attempts, errors).
    const onReconnectAttempt = (attempt) => log("reconnect attempt", attempt);
    const onManagerError = (error) => log("manager error:", error.message);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onConnectError);
    socket.on("room:members", onMembers);
    socket.io.on("reconnect_attempt", onReconnectAttempt);
    socket.io.on("error", onManagerError);

    return () => {
      clearTimeout(retry);
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onConnectError);
      socket.off("room:members", onMembers);
      socket.io.off("reconnect_attempt", onReconnectAttempt);
      socket.io.off("error", onManagerError);
      socket.disconnect();
    };
  }, [socket, send]);

  const isHost =
    room?.members.some((m) => m.host && m.phone === session?.phone) ?? false;

  const value = useMemo(
    () => ({
      room,
      session,
      isHost,
      connected,
      createRoom,
      joinRoom,
      leaveRoom,
    }),
    [room, session, isHost, connected, createRoom, joinRoom, leaveRoom],
  );

  return <RoomContext.Provider value={value}>{children}</RoomContext.Provider>;
}

export const useRoom = () => useContext(RoomContext);
