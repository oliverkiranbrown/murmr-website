"use client";
import { useState } from "react";
import Link from "next/link";

export default function Menu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Hamburger Icon */}
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
      >
        {/* Simple three-line hamburger */}
        <div className="space-y-1">
          <span className="block w-6 h-0.5 bg-black"></span>
          <span className="block w-6 h-0.5 bg-black"></span>
          <span className="block w-6 h-0.5 bg-black"></span>
        </div>
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border border-border rounded-md shadow-lg z-50">
          <a href="/about">
            <a className="block px-4 py-2 hover:bg-soft-peach-100">About</a>
          </a>
          <a href="/privacy">
            <a className="block px-4 py-2 hover:bg-soft-peach-100">Privacy</a>
          </a>
          <a href="/terms">
            <a className="block px-4 py-2 hover:bg-soft-peach-100">Terms</a>
          </a>
        </div>
      )}
    </div>
  );
}