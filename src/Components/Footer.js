import React from "react";
import { FaFacebook,FaInstagram,FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-purple-100 text-gray-800">.
    <div class="border-b border-gray-200 dark:border-slate-800">


    <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-wrap gap-6 justify-center text-sm text-gray-600 cursor-pointer">
      
      <span className=" font-medium"> 
       ISO Certified
      </span>
      <span className=" font-medium">
       GMP Complaint
      </span>
        <span className=" font-medium">
        FSSAI Approved
      </span>
        <span className=" font-medium">
        Quality Assuered
      </span>



    </div>
    </div>
      <div className="max-w-7xl mx-auto px-6 py-12 cursor-pointer">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-gray-900">

          <div>
            <div className="flex items-center gap-2 mb-4">
           
              <span className="font-semibold text-purple-500">
                Herito Wellness
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
            A science-driven wellness company delivering functional beverages and nutrition solutions designed for modern, balanced living.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-purple-500 mb-4 ">
              Registered Office
            </h4>
           
           <p className=" text-gray-600 text-sm">
            115/33, Gobichettipalayam, Erode – 638476, Tamil Nadu, Indi
           </p>
          </div>

          <div>
            <h4 className="font-semibold text-purple-500 mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className=" hover:text-purple-500">About Us</li>
              <li className=" hover:text-purple-500">Contact Us</li>
              <li className=" hover:text-purple-500">Privacy Policy</li>
              <li className=" hover:text-purple-500">Terms of Service</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-purple-500 mb-4">
              Support
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className=" hover:text-purple-500">FAQ</li>
              <li className=" hover:text-purple-500">Help Center</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 my-8" />

        <div className="flex flex-col md:flex-col sm: items-center justify-between gap-4">

          <div className="flex gap-5 text-gray-700 text-lg">
            <span className=" hover:text-blue-800"><FaFacebook/></span>
            <span className="hover:text-green-600"><FaWhatsapp/></span>
            <span className="hover:text-pink-600"><FaInstagram/></span>
            <span className="hover:text-cyan-900"><FaLinkedin/></span>
          </div>

          <p className="text-sm text-gray-600">
            © 2026 Herito Wellness. All rights reserved.
          </p>
           <p className="text-sm text-gray-600">
            Crafted by Poeage Technologies.
          </p>
        </div>

      </div>
    </footer>
  );
}
