"use client";

import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function Landing() {
  return (
    <section className="relative h-[calc(100vh-64px)] w-full">
      {/* Background Image */}
      <Image
        src="/college-hero.jpg"
        alt="College Hero"
        fill
        className="object-cover object-center"
        unoptimized
      />

      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Search content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-4 text-4xl font-bold text-white drop-shadow-lg">
          Find Your Perfect College
        </h1>
        <p className="mb-8 text-lg text-white/90">
          Search colleges, explore events, research works, and reviews
        </p>
        <form className="w-full max-w-xl">
          <div className="relative">
            <Input
              id="search"
              type="text"
              placeholder="Search for a college..."
              className="text-white bg-white placeholder-white text-sm pl-12 shadow-lg"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-100 pointer-events-none" />
          </div>
        </form>
      </div>
    </section>
  );
}
