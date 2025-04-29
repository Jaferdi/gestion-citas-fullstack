import { useState, useEffect } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { RoomEntity } from "@/domain/entities/RoomEntity";

export const useGetAllRooms = () => {
  const [roomList, setRoomList] = useState<RoomEntity[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async (): Promise<RoomEntity[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get("/v1/rooms/all", {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setRoomList(res.data ?? []);
      return res.data ?? [];
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ??
        error.message ??
        "Unknown error occurred";
      console.error("Error fetching rooms:", errorMessage, error);
      setError(errorMessage);
      setRoomList([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchRooms,
    roomList,
    loading,
    error,
  };
};
