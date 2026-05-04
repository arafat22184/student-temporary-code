"use client";
import { Button } from "@heroui/react";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const links = [
    { lable: "Home", path: "/" },
    { lable: "Products", path: "/products" },
  ];
  return (
    <div>
      <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
        <header className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Menu</span>
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <p className="font-bold">ACME</p>
            </div>
          </div>
          <ul className="hidden items-center gap-4 md:flex">
            {links.map((link, idx) => (
              <li key={idx}>
                <Link href={link.path}>{link.lable}</Link>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-4 md:flex">
            <Link href="/signin">Login</Link>
            <Link href="/signup">Sign Up</Link>
          </div>
        </header>

        {/* Mobile  */}
        {isMenuOpen && (
          <div className="border-t border-separator md:hidden">
            <ul className="flex flex-col gap-2 p-4">
              {links.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.path}>{link.lable}</Link>
                </li>
              ))}
              <Link href="/signin">Sign In</Link>
              <Link href="/signup">Sign Up</Link>
            </ul>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
