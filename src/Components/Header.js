import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "About Us", path: "/about" },
    { label: "Contact Us", path: "/contact" },
    { label: "Privacy Policy", path: "/privacypolicy" },
  ];

  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex h-16 items-center justify-between">

          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-2 border border-purple-400 rounded-md px-2.5 py-1 cursor-pointer"
          >
            <span className="text-purple-500 text-sm">H</span>
            <span className="text-gray-900 font-semibold text-sm tracking-wide">
              Herito Wellness
            </span>
          </div>

          
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-600  ">
            {links.map((item) => (
              <span
                key={item.label}
                onClick={() => navigate(item.path)}
                className="relative cursor-pointer hover:text-gray-900 transition
                  after:absolute after:-bottom-1 after:left-0 after:h-[1px]
                  after:w-0 after:bg-purple-500 after:transition-all
                  hover:after:w-full"
              >
                {item.label}
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-3">

            {/* <button
              onClick={() => navigate("/login")}
              className="hidden sm:block text-sm font-medium text-white px-4 py-1.5 rounded-md
                         bg-gradient-to-r from-purple-500 to-blue-700"
            >
              Login
            </button> */}

            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden text-gray-700"
            >
              ☰
            </button>
          </div>

        </div>

        {open && (
          <div className="lg:hidden border-t border-gray-200 py-4 space-y-3">
            {links.map((item) => (
              <div
                key={item.label}
                onClick={() => {
                  navigate(item.path);
                  setOpen(false);
                }}
                className="text-sm text-gray-700 cursor-pointer  hover:text-purple-500"
              >
                {item.label}
              </div>
            ))}

            {/* <button
              onClick={() => {
                navigate("/login");
                setOpen(false);
              }}
              className="mt-2 w-full text-sm font-medium text-white py-2 rounded-md
                         bg-gradient-to-r from-purple-500 to-blue-600"
            >
              Login
            </button> */}
          </div>
        )}
      </div>
    </header>
  );
}
