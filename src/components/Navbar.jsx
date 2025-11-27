"use client";
import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated";

  return (
    <nav className="sticky top-0 z-50 bg-amber-400 shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-14 items-center">
          <Link href="/" className="text-xl font-bold text-white">🐶 WoofHub</Link>

          <div className="hidden md:flex space-x-6 items-center text-lg text-white">
            <Link href="/products">Products</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>

            {!isLoggedIn ? (
              <>
                <Link href="/auth">Login</Link>
                <Link href="/auth">Register</Link>
              </>
            ) : (
              <div className="relative">
                <button onClick={() => setDropdownOpen(!dropdownOpen)} className="font-semibold">
                  {session.user?.name || session.user?.email?.split("@")[0]} ▼
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white shadow-md rounded-md p-2 text-black">
                    <p className="px-3 py-1 text-sm text-gray-600 border-b">{session.user?.email}</p>
                    <Link href="/add-product" className="block px-3 py-2 hover:bg-gray-100">Add Product</Link>
                    <Link href="/manage-products" className="block px-3 py-2 hover:bg-gray-100">Manage Products</Link>
                    <button onClick={() => signOut({ callbackUrl: "/" })} className="w-full text-left px-3 py-2 hover:bg-gray-100">Logout</button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button className="md:hidden text-2xl" onClick={() => setMobileOpen(!mobileOpen)}>☰</button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-amber-300 py-3 space-y-2 text-lg">
            <Link href="/products" className="block px-3">Products</Link>
            <Link href="/about" className="block px-3">About</Link>
            <Link href="/contact" className="block px-3">Contact</Link>

            {!isLoggedIn ? (
              <>
                <Link href="/auth" className="block px-3">Login</Link>
                <Link href="/auth" className="block px-3">Register</Link>
              </>
            ) : (
              <>
                <p className="px-3 text-sm text-gray-700">{session.user?.email}</p>
                <Link href="/add-product" className="block px-3">Add Product</Link>
                <Link href="/manage-products" className="block px-3">Manage Products</Link>
                <button onClick={() => signOut({ callbackUrl: "/" })} className="block px-3 text-left w-full">Logout</button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
