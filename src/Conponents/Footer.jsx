import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* <!-- Logo / Brand --> */}
            <div className="text-lg font-semibold text-white">MyWebsite</div>

            {/* <!-- Links --> */}
            <div className="flex space-x-6 text-sm">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
              <Link href="/shop" className="hover:text-white">
                Shop
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </div>

            {/* <!-- Copyright --> */}
            <div className="text-sm text-gray-400">
              © 2026 MyWebsite. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
