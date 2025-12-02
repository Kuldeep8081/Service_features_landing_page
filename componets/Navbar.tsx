"use client";
import React, { useState } from "react";

export function Navbar() {
    const [open, setOpen] = useState(false);
    return (
        <header className="sticky top-0 w-full border-b border-gray-500 bg-gray-200">
            <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="shrink-0">
                        <a href="#" className="text-lg font-semibold tracking-tight text-gray-800">
                            MyBrand
                        </a>
                    </div>


                    <div className="hidden md:flex md:items-center md:space-x-6">
                        <a href="#" className="text-sm font-medium text-gray-950 hover:text-gray-600">
                            Home
                        </a>
                        <a href="#features" className="text-sm font-medium  text-gray-950 hover:text-gray-600">
                            Services
                        </a>
                        <a href="#contact" className="text-sm font-medium text-gray-950 hover:text-gray-600">
                            Contact
                        </a>
                    </div>


                    <div className="md:hidden">
                        <button
                            aria-controls="mobile-menu"
                            aria-expanded={open}
                            onClick={() => setOpen((s) => !s)}
                            className="inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300 text-gray-500"
                        >
                            <span className="sr-only">Toggle menu</span>
                            <svg
                                className={`${open ? "hidden" : "block"} h-6 w-6`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                            <svg
                                className={`${open ? "block" : "hidden"} h-6 w-6`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>


                {/* Mobile menu */}
                <div className={`${open ? "block" : "hidden"} md:hidden`} id="mobile-menu">
                    <div className="pt-2 pb-4 space-y-1">
                        <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-950 hover:text-gray-600">
                            Home
                        </a>
                        <a href="#features" className="block px-3 py-2 rounded-md text-base font-medium text-gray-950 hover:text-gray-600">
                            Services
                        </a>
                        <a href="#contact" className="block px-3 py-2 rounded-md text-base font-medium  text-gray-950 hover:text-gray-600">
                            Contact
                        </a>
                    </div>
                </div>
            </nav>
        </header>
    );
}