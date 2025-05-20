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
    code?: string;
    patientName?: string;
    procedureTitle?: string;
    status?: string;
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
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const processedNotificationIds = new Set();

  useEffect(() => {
    if (!socket) return;

    if (socket.connected) {
      socket.emit("get-pending-notifications");
    }

    const handleConnect = () => {
      socket.emit("get-pending-notifications");
    };

    socket.on("connect", handleConnect);

    const handleNotification = (
      data: any,
      type: "success" | "warning" | "info"
    ) => {
      if (data.id && processedNotificationIds.has(data.id)) {
        console.log(
          `Notificación #${data.id} ya procesada anteriormente, ignorando`
        );
        return;
      }

      // Registrar el ID para evitar duplicados futuros
      if (data.id) {
        processedNotificationIds.add(data.id);
      }

      // Resto del código sin cambios
      const id = `rt-${Date.now()}`;
      const newNotification = {
        id,
        title: data.title || "Notification",
        message: data.message || "No details available",
        date: data.createdAt ? new Date(data.createdAt) : new Date(),
        read: false,
        type,
        data,
      };

      setNotifications((prev) => {
        // Verificación de duplicados local (mantener esta también)
        const isDuplicate = prev.some(
          (n) =>
            n.title === newNotification.title &&
            n.message === newNotification.message &&
            Date.now() - new Date(n.date).getTime() < 5000
        );

        if (isDuplicate) {
          console.log("Ignorando notificación duplicada (contenido similar)");
          return prev;
        }

        return [newNotification, ...prev].slice(0, 10);
      });

      setUnreadCount((prev) => prev + 1);
    };

    // Modificar handlePendingNotifications para registrar IDs procesados
    const handlePendingNotifications = (pendingNotifications: any) => {
      if (
        !Array.isArray(pendingNotifications) ||
        pendingNotifications.length === 0
      )
        return;

      try {
        const formattedNotifications = pendingNotifications
          .filter((notification) => {
            // Si la notificación no tiene datos válidos, filtrarla
            if (!notification || !notification.data) return false;

            // Si esta notificación ya fue procesada antes, filtrarla
            if (
              notification.id &&
              processedNotificationIds.has(notification.id)
            ) {
              console.log(
                `Notificación pendiente #${notification.id} ya procesada, ignorando`
              );
              return false;
            }

            // Registrar esta notificación como procesada
            if (notification.id) {
              processedNotificationIds.add(notification.id);
            }

            return true;
          })
          .map((notification) => {
            // Resto del código sin cambios
            let type: "success" | "warning" | "info" = "info";
            if (notification.event?.includes("created")) type = "success";
            if (notification.event?.includes("declined")) type = "warning";

            return {
              id: `db-${notification.id}`,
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
        console.error("Error procesando notificaciones pendientes:", error);
      }
    };

    // Resto del código sin cambios
    socket.on("pending-notifications", handlePendingNotifications);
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
      socket.off("connect", handleConnect);
      socket.off("pending-notifications", handlePendingNotifications);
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

    if (socket) {
      socket.emit("mark-all-notifications-read");
    }
  };

  // Manejar clic en notificación
  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);

    const id = notification.data?.id;
    if (id) {
      router.push(`/staff/appointments/consult?id=${id}`);
    }

    setIsOpen(false);
  };

  // Renderizar icono según tipo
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
          className="p-2 rounded-full hover:bg-gray-100"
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
