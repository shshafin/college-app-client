"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button"; // ShadCN Button path
import { useUser } from "@/hooks/auth.hook"; // tumaar useUser hook

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const { user } = useUser(); // ✅ get logged in user

  const getUserInitial = () => {
    if (!user?.email) return "?";
    return user.email.charAt(0).toUpperCase();
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center">
            <span className="font-bold text-xl text-purple-700">
              MyCollegeApp
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-purple-700">
              Home
            </Link>
            <Link
              href="/colleges"
              className="text-gray-700 hover:text-purple-700">
              Colleges
            </Link>
            <Link
              href="/admission"
              className="text-gray-700 hover:text-purple-700">
              Admission
            </Link>

            {/* My College (only if logged in) */}
            {user && (
              <Link
                href="/my-college"
                className="text-gray-700 hover:text-purple-700">
                My College
              </Link>
            )}

            {/* Login Button or User Initial */}
            {user ? (
              <div className="w-8 h-8 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold">
                {getUserInitial()}
              </div>
            ) : (
              <Link href="/login">
                <Button
                  size="sm"
                  variant="default">
                  Login
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-purple-700 focus:outline-none">
              {isOpen ? (
                <XIcon className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 px-2 pt-2 pb-3 space-y-1 shadow-md">
          <Link
            href="/"
            className="block px-3 py-2 rounded-md text-gray-700 hover:text-purple-700 hover:bg-gray-100">
            Home
          </Link>
          <Link
            href="/colleges"
            className="block px-3 py-2 rounded-md text-gray-700 hover:text-purple-700 hover:bg-gray-100">
            Colleges
          </Link>
          <Link
            href="/admission"
            className="block px-3 py-2 rounded-md text-gray-700 hover:text-purple-700 hover:bg-gray-100">
            Admission
          </Link>

          {/* My College (mobile) */}
          {user && (
            <Link
              href="/my-college"
              className="block px-3 py-2 rounded-md text-gray-700 hover:text-purple-700 hover:bg-gray-100">
              My College
            </Link>
          )}

          {/* Login / User initial */}
          {user ? (
            <div className="block px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold">
                {getUserInitial()}
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="block cursor-pointer px-3 py-2">
              <Button
                size="sm"
                variant="default"
                className="w-full">
                Login
              </Button>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
