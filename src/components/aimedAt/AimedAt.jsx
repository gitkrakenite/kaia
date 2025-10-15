import React from "react";
import { RiGovernmentFill } from "react-icons/ri";
import { FaIndustry, FaSchool, FaLaptop, FaHandsHelping } from "react-icons/fa";

import BackImg from "@/../public/productivity.jpg";
import Image from "next/image";
import Link from "next/link";

const AimedAt = () => {
  const data = [
    {
      category: "Government",
      entities: ["Ministries", "Agencies", "Regulators"],
      bgColor: "bg-blue-600",
    },
    {
      category: "Industry & Private Sector",
      entities: [
        "Multinationals",
        "Large Corporations",
        "Small Medium Enterprises",
        "Investors",
      ],
      bgColor: "bg-green-600",
    },
    {
      category: "Academia & Research",
      entities: ["Universities", "TVETS", "Colleges", "Research Institutions"],
      bgColor: "bg-purple-600",
    },
    {
      category: "Civil Society",
      entities: [
        "NGOs",
        "Advocacy Groups",
        "International Development Advisory Institutions (IDAs)",
        "Philanthropies",
      ],
      bgColor: "bg-orange-600",
    },
  ];

  return (
    <div className="mt-[3em]">
      <div className="relative w-full h-[85vh] sm:h-[65vh] overflow-hidden">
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
            <h2 className="text-[2.4em] font-[500] mb-[1em] sm:mb-[1.4em]  text-white text-center">
              Who can join
            </h2>
            <div className=" sm:w-[90%]  lg-[70%] xl:w-[65%] m-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="text-white flex items-center gap-4 mb-6">
                  <p>
                    <RiGovernmentFill className="text-2xl" />
                  </p>
                  <p style={{ lineHeight: "1.5em" }} className="text-lg">
                    Government - Ministries, Agencies, Regulators
                  </p>
                </div>

                <div className="text-white flex items-center gap-4 mb-6">
                  <p>
                    <FaIndustry className="text-2xl" />
                  </p>
                  <p style={{ lineHeight: "1.5em" }} className="text-lg">
                    Industry & Private Sector – Multinationals, Large
                    Corporations, Small Medium Enterprises, Investors
                  </p>
                </div>
              </div>

              <div>
                <div className="text-white flex items-center gap-4 mb-6">
                  <p>
                    <FaSchool className="text-2xl" />
                  </p>
                  <p style={{ lineHeight: "1.5em" }} className="text-lg">
                    Academia & Research – Universities, TVETS, Colleges,
                    Research Institutions
                  </p>
                </div>
                <div className="text-white flex items-center gap-4 mb-6">
                  <p>
                    <FaHandsHelping className="text-2xl" />
                  </p>
                  <p style={{ lineHeight: "1.5em" }} className="text-lg">
                    Civil Society – NGOs, Advocacy Groups, International
                    Development Advisory Institutions (IDAs), Philanthropies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AimedAt;
