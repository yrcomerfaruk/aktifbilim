"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="flex flex-col md:flex-row items-center justify-between px-4 py-6 md:px-12 md:py-8 gap-3 max-w-7xl mx-auto">
      <div className="text-lg md:text-2xl font-bold">Aktif Bilim</div>
      <div className="flex gap-3 md:gap-6">
        <Link 
          href="/" 
          className={`text-xs md:text-sm ${isActive("/") ? "text-white border-b border-white" : "text-white/70 hover:text-white"}`}
        >
          Ana Sayfa
        </Link>
        <Link 
          href="/topluluk" 
          className={`text-xs md:text-sm ${isActive("/topluluk") ? "text-white border-b border-white" : "text-white/70 hover:text-white"}`}
        >
          Topluluk
        </Link>
        <Link 
          href="/bireysel" 
          className={`text-xs md:text-sm ${isActive("/bireysel") ? "text-white border-b border-white" : "text-white/70 hover:text-white"}`}
        >
          Bireysel
        </Link>
        <Link 
          href="/kurumsal" 
          className={`text-xs md:text-sm ${isActive("/kurumsal") ? "text-white border-b border-white" : "text-white/70 hover:text-white"}`}
        >
          Kurumsal
        </Link>
      </div>
    </nav>
  );
}
