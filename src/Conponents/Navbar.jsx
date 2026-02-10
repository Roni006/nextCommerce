import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <>
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* <!-- Logo --> */}
            <div className="text-xl font-bold text-gray-800">
              <Link href="/">
                <h1 className="text-2xl font-bold"> FoothPath</h1>
              </Link>
            </div>

            {/* <!-- Desktop Menu --> */}
            <div className="hidden md:flex space-x-6">
              <Link href="/" className="text-gray-600 hover:text-gray-900 font-semibold text-base">
                Home
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-900 font-semibold text-base">
                About
              </Link>
              <Link href="/shop" className="text-gray-600 hover:text-gray-900 font-semibold text-base">
                Shop
              </Link>
              <Link
                href="/contact"
                className="text-gray-600 hover:text-gray-900 font-semibold text-base"
              >
                Contact
              </Link>
            </div>

            {/* <!-- Button --> */}
            <div className="hidden md:block">
              <a
                href="#"
                className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
              >
                Get Started
              </a>
            </div>

            {/* <!-- Mobile Menu Button --> */}
            <div className="md:hidden">
              <button className="text-gray-700 focus:outline-none">☰</button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
