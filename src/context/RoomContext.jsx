import { createContext, useContext, useState } from "react";
import initialRooms from "../data/rooms";

const RoomContext = createContext();

export function RoomProvider({ children }) {
  const [rooms, setRooms] = useState(initialRooms);

  // Add Room
  const addRoom = (newRoom) => {
    setRooms((prevRooms) => [
      ...prevRooms,
      newRoom,
    ]);
  };

  // Update Room
  const updateRoom = (updatedRoom) => {
    setRooms((prevRooms) =>
      prevRooms.map((room) =>
        room.id === updatedRoom.id
          ? updatedRoom
          : room
      )
    );
  };

  // Delete Room
  const deleteRoom = (roomId) => {
    setRooms((prevRooms) =>
      prevRooms.filter((room) => room.id !== roomId)
    );
  };

  // Update Room Status
  const updateRoomStatus = (roomId, newStatus) => {
    setRooms((prevRooms) =>
      prevRooms.map((room) =>
        room.id === roomId
          ? {
              ...room,
              status: newStatus,
            }
          : room
      )
    );
  };

  // Get Room By Number
  const getRoomByNumber = (roomNumber) => {
    return rooms.find(
      (room) => room.number === roomNumber
    );
  };

  return (
    <RoomContext.Provider
      value={{
        rooms,
        addRoom,
        updateRoom,
        deleteRoom,
        updateRoomStatus,
        getRoomByNumber,
      }}
    >
      {children}
    </RoomContext.Provider>
  );
}

// Custom Hook
export function useRooms() {
  return useContext(RoomContext);
}

export default RoomContext;