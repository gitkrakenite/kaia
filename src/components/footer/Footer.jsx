import React from "react";
import { AiOutlineMail } from "react-icons/ai";
import { MdOutlineLocalPhone } from "react-icons/md";
import { FiMapPin } from "react-icons/fi";
import { CiCalendar } from "react-icons/ci";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col justify-center items-center text-center  gap-8 mb-8">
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

        <p>© Copyright 2023 KEPSA | All rights reserved.</p>

        {/* contact information */}
        <div>
          <h3 className="font-bold text-lg mb-4">Contact Us</h3>
          <div className="flex items-center justify-center gap-2 mb-3">
            <AiOutlineMail className="text-lg" />
            <a href="mailto:test@kaia.org">test@kaia.org</a>
          </div>
          <div className="flex items-center justify-center gap-2 mb-3">
            <MdOutlineLocalPhone className="text-lg" />
            <a href="tel:+123456789">+123456789</a>
          </div>
          <div className="flex items-center justify-center gap-2 mb-3">
            <FiMapPin className="text-lg" />
            <p>123 Street Name, City, Country</p>
          </div>
          <div className="flex items-center justify-center gap-2 mb-3">
            <CiCalendar className="text-lg" />
            <p>Mon - Fri: 9:00 AM - 5:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
