import { useEffect, useState } from "react";

type NotificationProps = {
  message: string;
  type?: "success" | "error";
  duration?: number;
};

export default function Notification({ message, type = "success", duration = 3000 }: NotificationProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [message, duration]);

  if (!message) return null;

  return (
    <div className={`notification ${type} ${visible ? "show" : ""}`}>
      {message}
    </div>
  );
}
