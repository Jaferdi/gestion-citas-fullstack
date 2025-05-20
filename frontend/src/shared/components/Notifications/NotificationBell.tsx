"use client";
import React, { useState, useEffect, useRef } from "react";
import { useWebSocket } from "@/context/WebSocketContext";
import { Badge } from "primereact/badge";
import { useRouter } from "next/navigation";
import CustomButton from "../Button/Button";

interface Notification {
  id: string;
  title: string;
  message: string;
  date: Date;
  read: boolean;
  type: "success" | "warning" | "info";
  data?: any;
}

const NotificationBell = () => {
  const { socket } = useWebSocket();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const connectionTimeRef = useRef<Date | null>(null);
  const processedIds = useRef(new Set()).current;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!socket) return;

    const handleConnect = () => {
      connectionTimeRef.current = new Date();
      socket.emit("get-pending-notifications");
    };

    const handleRealtimeNotification = (
      data: any,
      type: "success" | "warning" | "info"
    ) => {
      if (data.id && processedIds.has(data.id)) return;

      if (data.createdAt && connectionTimeRef.current) {
        const notifDate = new Date(data.createdAt);
        if (notifDate < connectionTimeRef.current) return;
      }

      if (data.id) processedIds.add(data.id);

      const formattedNotification = {
        id: `rt-${Date.now()}`,
        title: data.title || "Notification",
        message: data.message || "No details available",
        date: new Date(data.createdAt || Date.now()),
        read: false,
        type,
        data,
      };

      setNotifications((prev) => [formattedNotification, ...prev].slice(0, 10));
      setUnreadCount((prev) => prev + 1);
    };

    const handlePendingNotifications = (pendingNotifications: any[]) => {
      if (
        !Array.isArray(pendingNotifications) ||
        pendingNotifications.length === 0
      )
        return;

      try {
        const formattedNotifications = pendingNotifications
          .filter((notification) => notification && notification.data)
          .filter(
            (notification) =>
              !(notification.id && processedIds.has(notification.id))
          )
          .map((notification) => {
            if (notification.id) processedIds.add(notification.id);
            let type: "success" | "warning" | "info" = "info";
            if (notification.event?.includes("created")) type = "success";
            if (notification.event?.includes("declined")) type = "warning";

            return {
              id: `db-${notification.id}-${Date.now()}`,
              title: notification.data.title || "Notification",
              message: notification.data.message || "No details available",
              date: new Date(notification.createdAt || Date.now()),
              read: false,
              type,
              data: notification.data,
            };
          });

        if (formattedNotifications.length > 0) {
          setNotifications((prev) =>
            [...formattedNotifications, ...prev].slice(0, 10)
          );
          setUnreadCount((prev) => prev + formattedNotifications.length);
        }
      } catch (error) {
        // Error silencioso
      }
    };

    if (socket.connected) handleConnect();

    socket.on("connect", handleConnect);
    socket.on("pending-notifications", handlePendingNotifications);
    socket.on("appointment:created", (data) =>
      handleRealtimeNotification(data, "success")
    );
    socket.on("appointment:status-changed", (data) =>
      handleRealtimeNotification(data, "info")
    );
    socket.on("appointment:declined", (data) =>
      handleRealtimeNotification(data, "warning")
    );

    return () => {
      socket.off("connect", handleConnect);
      socket.off("pending-notifications", handlePendingNotifications);
      socket.off("appointment:created");
      socket.off("appointment:status-changed");
      socket.off("appointment:declined");
    };
  }, [socket, processedIds]);

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
    if (socket) socket.emit("mark-notification-read", id);
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);
    if (socket) socket.emit("mark-all-notifications-read");
  };

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    router.push(`/staff/appointments`);
    setIsOpen(false);
  };

  const renderNotificationIcon = (type: string) => {
    const icons = {
      success: "pi pi-check-circle text-green-500",
      warning: "pi pi-exclamation-triangle text-yellow-500",
      info: "pi pi-info-circle text-blue-500",
    };
    return <i className={icons[type as keyof typeof icons] || icons.info} />;
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="relative">
        <CustomButton
          type="button"
          className="p-2 rounded-full hover:bg-gray-100"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Notifications"
        >
          <i
            className={`pi pi-bell text-xl ${unreadCount > 0 ? "text-blue-600" : ""}`}
          />
        </CustomButton>
        {unreadCount > 0 && (
          <Badge
            value={unreadCount}
            severity="danger"
            className="absolute -top-1 -right-1 z-10"
          />
        )}
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg z-50 border border-gray-200 overflow-hidden">
          <div className="p-3 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
            <span className="font-semibold">Notifications</span>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-xs text-blue-600 hover:text-blue-800"
              >
                Mark all as read
              </button>
            )}
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                No notifications
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                    notification.read ? "opacity-70" : "bg-blue-50"
                  }`}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <div className="flex items-center gap-2">
                    {renderNotificationIcon(notification.type)}
                    <div className="font-bold">{notification.title}</div>
                  </div>
                  <div className="text-sm mt-1">{notification.message}</div>
                  {notification.data?.patientName && (
                    <div className="text-xs text-gray-600">
                      Patient: {notification.data.patientName}
                    </div>
                  )}
                  <div className="text-xs text-gray-500 mt-1">
                    {new Date(notification.date).toLocaleString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit",
                      day: "numeric",
                      month: "short",
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
