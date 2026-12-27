"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";

export default function Toasts() {
  const path = usePathname();
  useEffect(() => {
    const message = sessionStorage.getItem("flash");
    if (!message) return;
    sessionStorage.removeItem("flash");
    if (!["/login", "/register"].includes(path)) toast.success(message, { toastId: "flash" });
  }, [path]);
  return <ToastContainer position="top-right" autoClose={3000} />;
}