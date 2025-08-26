"use client";
import Image from "next/image";
import movieLogo from "@/assets/images/logo.png";

export const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Image
              src={movieLogo}
              alt="Movie Blog Logo"
              width={60}
              height={60}
            />
            <span className="text-xl font-bold text-slate-800">
              Movie Blog Project
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
