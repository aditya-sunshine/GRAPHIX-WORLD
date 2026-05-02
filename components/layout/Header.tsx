"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  {
    name: "Services",
    href: "/services",
    dropdown: [
      { name: "Flex Printing & Banners", href: "/services/flex-printing" },
      { name: "3D Letters & Signage", href: "/services/3d-letters" },
      { name: "LED Signage", href: "/services/led-signage" },
      { name: "ACP Boards", href: "/services/acp-boards" },
      { name: "Corporate Branding", href: "/services/corporate-branding" },
      { name: "Event Branding", href: "/services/event-branding" },
    ],
  },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-5",
        scrolled ? "bg-white/90 backdrop-blur-xl shadow-sm border-b border-gray-100" : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-clash font-bold tracking-tight text-primary">
            GRAPHIX<span className="text-accent-orange">WORLD</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              <Link
                href={link.href}
                className={cn(
                  "text-sm font-semibold tracking-wide transition-colors hover:text-accent-orange flex items-center gap-1.5",
                  pathname === link.href ? "text-accent-orange" : "text-text-charcoal"
                )}
              >
                {link.name}
                {link.dropdown && <ChevronDown className="w-4 h-4 opacity-50 group-hover:rotate-180 transition-transform" />}
              </Link>

              {link.dropdown && (
                <div className="absolute top-full left-0 pt-4 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-white shadow-2xl border border-gray-100 rounded-2xl py-4 w-72 overflow-hidden">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-8 py-3 text-sm hover:bg-gray-50 transition-colors text-text-charcoal hover:text-accent-orange font-medium"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-text-charcoal p-2 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </nav>

      {/* Mobile Navigation Menu */}
      <div
        className={cn(
          "fixed inset-0 top-[88px] bg-white z-40 lg:hidden transition-transform duration-500 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col p-8 gap-8 h-full overflow-y-auto">
          {navLinks.map((link) => (
            <div key={link.name} className="flex flex-col gap-5">
              <Link
                href={link.href}
                className={cn(
                  "text-3xl font-clash font-bold",
                  pathname === link.href ? "text-accent-orange" : "text-text-charcoal"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
              {link.dropdown && (
                <div className="flex flex-col gap-4 pl-6 border-l-2 border-gray-100">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-xl text-gray-500 font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
