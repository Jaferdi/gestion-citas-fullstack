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
  data?: {
    id?: number;
    appointmentId?: number;
    code?: string;
    status?: string;
    patientName?: string;
    procedureTitle?: string;
  };
}

const NotificationBell = () => {
  const { socket } = useWebSocket();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("notifications");
      if (saved) {
        const parsedNotifications = JSON.parse(saved);
        setNotifications(parsedNotifications);
        setUnreadCount(
          parsedNotifications.filter((n: Notification) => !n.read).length
        );
      }
    } catch (e) {
      console.error("Error loading saved notifications:", e);
    }
  }, []);

  useEffect(() => {
    if (notifications.length > 0) {
      localStorage.setItem("notifications", JSON.stringify(notifications));
    }
  }, [notifications]);

  useEffect(() => {
    if (!socket) return;

    const handleNotification = (
      data: any,
      type: "success" | "warning" | "info"
    ) => {
      const newNotification: Notification = {
        id: Date.now().toString(),
        title: data.title || "Notification",
        message: data.message || "No details available",
        date: new Date(),
        read: false,
        type,
        data,
      };

      setNotifications((prev) => [newNotification, ...prev].slice(0, 10));
      setUnreadCount((prev) => prev + 1);
    };

    socket.on("appointment:created", (data) =>
      handleNotification(data, "success")
    );
    socket.on("appointment:status-changed", (data) =>
      handleNotification(data, "info")
    );
    socket.on("appointment:declined", (data) =>
      handleNotification(data, "warning")
    );

    return () => {
      socket.off("appointment:created");
      socket.off("appointment:status-changed");
      socket.off("appointment:declined");
    };
  }, [socket]);

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  };
  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
    setUnreadCount(0);
  };

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    router.push(`/staff/appointments`);
    setIsOpen(false);
  };

  const renderNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <i className="pi pi-check-circle text-green-500" />;
      case "warning":
        return <i className="pi pi-exclamation-triangle text-yellow-500" />;
      case "info":
        return <i className="pi pi-info-circle text-blue-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="relative">
        <CustomButton
          type="button"
          className="p-2 rounded-full hover:bg-gray-100 overflow-hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Notifications"
        >
          <i
            className={`pi pi-bell text-xl ${
              unreadCount > 0 ? "text-blue-600" : ""
            }`}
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
                  <div className="text-xs text-gray-500 mt-1">
                    {new Date(notification.date).toLocaleTimeString()}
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
