import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100  mt-10">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* 🔹 Left Section */}
        <div className="text-gray-600 text-sm text-center sm:text-left">
          © {new Date().getFullYear()}{" "}
          <span className="font-bold ">E-Cart</span>. All rights reserved.
        </div>

        {/* 🔹 Right Section (Navigation Links) */}
        <div className="flex items-center gap-4 text-sm">
          <Link
            to="/about"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            Contact
          </Link>
          <Link
            to="/privacy"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
