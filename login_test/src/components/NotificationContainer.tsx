import { useState } from "react";

type NotificationType = {
  id: number;
  message: string;
  type: "success" | "error";
  visible: boolean;
};

let idCounter = 0;

export default function useNotification() {
  const [notifications, setNotifications] = useState<NotificationType[]>([]);

  const addNotification = (message: string, type: "success" | "error" = "success", duration = 3000) => {
    const id = ++idCounter;
    const newNotification: NotificationType = { id, message, type, visible: true };
    setNotifications((prev) => [...prev, newNotification]);

    // Start fade-out before removing
    setTimeout(() => fadeOutNotification(id), duration);
  };

  const fadeOutNotification = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, visible: false } : n))
    );

    // Remove from state after fade-out duration
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 500); // match CSS transition duration
  };

  const NotificationStack = () => (
    <div className="notification-wrapper">
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`notification ${n.type} ${n.visible ? "show" : ""}`}
        >
          <span>{n.message}</span>
          <button className="close-btn" onClick={() => fadeOutNotification(n.id)}>×</button>
        </div>
      ))}
    </div>
  );

  return { addNotification, NotificationStack };
}
