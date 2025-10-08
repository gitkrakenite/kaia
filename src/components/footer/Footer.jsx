import React from "react";
import { AiOutlineMail } from "react-icons/ai";
import { MdOutlineLocalPhone } from "react-icons/md";
import { FiMapPin } from "react-icons/fi";
import { CiCalendar } from "react-icons/ci";

const Footer = () => {
  return (
    <div className="bg-[#0067b8] text-white p-[2em] rounded-lg mb-4">
      <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
        {/* logo section */}
        <div>
          <h2 className="font-bold text-3xl mb-3">KAIA</h2>
          <p className="font-semibold text-lg mb-5">
            Kenya Artificial Intelligence Alliance
          </p>

          <p className="text-sm">
            Turning isolated advancements into a coordinated national movement
          </p>
        </div>
        {/* social media links */}
        <div>
          <h3 className="font-bold text-lg mb-4">Let's Connect</h3>
          <div className="flex flex-col gap-1">
            <p className="hover:underline cursor-pointer">Facebook</p>
            <p className="hover:underline cursor-pointer">Twitter</p>
            <p className="hover:underline cursor-pointer">LinkedIn</p>
            <p className="hover:underline cursor-pointer">Instagram</p>
          </div>
        </div>
        {/* contact information */}
        <div>
          <h3 className="font-bold text-lg mb-4">Contact Us</h3>
          <div className="flex items-center gap-2 mb-3">
            <AiOutlineMail className="text-lg" />
            <a href="mailto:test@kaia.org">test@kaia.org</a>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <MdOutlineLocalPhone className="text-lg" />
            <a href="tel:+123456789">+123456789</a>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <FiMapPin className="text-lg" />
            <p>123 Street Name, City, Country</p>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <CiCalendar className="text-lg" />
            <p>Mon - Fri: 9:00 AM - 5:00 PM</p>
          </div>
        </div>
        {/* additional links */}
        <div>
          <h3 className="font-bold text-lg mb-4">Additional Links</h3>
          <p className="hover:underline cursor-pointer mb-2">KEPSA</p>
          <p className="hover:underline cursor-pointer mb-2">Microsoft</p>
          <p className="hover:underline cursor-pointer">Copilot</p>
        </div>
      </div>
      <p>© Copyright 2023 KEPSA | All rights reserved.</p>
    </div>
  );
};

export default Footer;
