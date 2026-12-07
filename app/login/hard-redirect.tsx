"use client";
import { useEffect } from "react";

// Muat ulang penuh ke "/" supaya GTM dari halaman publik tidak terbawa ke halaman struk.
export default function HardRedirect() {
  useEffect(() => {
    window.location.replace("/");
  }, []);
  return null;
}
