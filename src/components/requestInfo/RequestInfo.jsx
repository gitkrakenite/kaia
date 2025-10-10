import React from "react";
import { FaHandPointRight } from "react-icons/fa";

import BackImg from "@/../public/frt.jpg";
import Image from "next/image";
import Link from "next/link";

const RequestInfo = () => {
  return (
    <div className="mt-[2em]">
      <div className="relative w-full h-[43vh] overflow-hidden">
        {/* background video */}
        <Image
          //key={currentVideo} // ensures reload when video index changes
          //src={videos[currentVideo]}
          src={BackImg}
          alt="BackImage"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />

        {/* dark overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-[#0067b8]/90" />

        {/* content overlay */}
        <div className="absolute w-full h-full top-0 px-[2em] xl:px-[5em] flex flex-col justify-center">
          <div>
            <h2 className="text-3xl sm:text-5xl font-bold mb-[16px] text-white text-center">
              Want to know more ?
            </h2>
            <p className="text-center text-white text-lg mb-[1.4em]">
              Request more information
            </p>
            <div className="flex justify-center">
              <Link
                href="/contact"
                className="bg-white p-2 rounded-lg hover:text-blue-800"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestInfo;
