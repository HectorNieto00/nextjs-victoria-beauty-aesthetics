"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Products", href: "/products" },
  { name: "Certification", href: "/academy" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="Victoria Beauty & Aesthetics"
            width={100}
            height={40}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium hover:text-neutral-600 transition"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop Sign In */}
        <Link
          href="/"
          className="hidden md:inline-block text-sm font-medium px-4 py-2 border rounded-full hover:bg-neutral-100 transition"
        >
          Sign In
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden cursor-pointer hover:opacity-70 transition"
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={28} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/40" onClick={() => setIsOpen(false)} />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-white shadow-lg transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-20 border-b">
          <Image
            src="/images/logo.png"
            alt="Victoria Beauty & Aesthetics"
            width={100}
            height={36}
          />
          <button 
            onClick={() => setIsOpen(false)} 
            className="cursor-pointer hover:opacity-70 transition"
            aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col gap-6 px-6 py-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium hover:text-pink-500 transition"
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="mt-6 inline-block text-center px-4 py-3 border rounded-full hover:bg-neutral-100 transition"
          >
            Sign In
          </Link>
        </div>
      </div>
    </header>
  );
}
