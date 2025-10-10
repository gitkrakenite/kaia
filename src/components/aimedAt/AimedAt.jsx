import React from "react";
import { RiGovernmentFill } from "react-icons/ri";
import { FaIndustry, FaSchool, FaLaptop, FaHandsHelping } from "react-icons/fa";

import BackImg from "@/../public/productivity.jpg";
import Image from "next/image";
import Link from "next/link";

const AimedAt = () => {
  return (
    <div className="mt-[3em]">
      <div className="relative w-full h-[77vh] sm:h-[65vh] overflow-hidden">
        <Image
          src={BackImg}
          alt="BackImage"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />

        {/* dark overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-[#0067b8]/90" />

        {/* content overlay */}
        <div className="absolute w-full h-full top-0 px-[2em] xl:px-[5em] flex flex-col justify-center">
          <div>
            <h2 className="text-3xl sm:text-5xl font-bold mb-[1.4em] text-white text-center">
              Who is it aimed at ?
            </h2>
            <div className=" md-[70%] lg:w-[60%] m-auto">
              <div className="text-white flex items-center gap-4 mb-6">
                <p>
                  <RiGovernmentFill className="text-2xl" />
                </p>
                <p style={{ lineHeight: "1.5em" }} className="text-lg">
                  Ministries, regulatory bodies, and government agencies
                </p>
              </div>

              <div className="text-white flex items-center gap-4 mb-6">
                <p>
                  <FaIndustry className="text-2xl" />
                </p>
                <p style={{ lineHeight: "1.5em" }} className="text-lg">
                  Industry & Private Sector - Large Corporations &
                  Multinationals, Small and Medium Enterprises (SMEs), Investors
                </p>
              </div>

              <div className="text-white flex items-center gap-4 mb-6">
                <p>
                  <FaSchool className="text-2xl" />
                </p>
                <p style={{ lineHeight: "1.5em" }} className="text-lg">
                  Academia & Research Institutions - Universities, Colleges,
                  Researchers
                </p>
              </div>
              <div className="text-white flex items-center gap-4 mb-6">
                <p>
                  <FaHandsHelping className="text-2xl" />
                </p>
                <p style={{ lineHeight: "1.5em" }} className="text-lg">
                  Civil Society & Development Partners - NGOs, Advocacy Groups,
                  IDAs and Philanthropies
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AimedAt;
