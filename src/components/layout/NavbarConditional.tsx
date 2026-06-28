"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";

export default function NavbarConditional() {
  const pathname = usePathname();
  if (pathname.startsWith("/auth") || pathname.startsWith("/admin")) return null;
  return <Navbar />;
}
