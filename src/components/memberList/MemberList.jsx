import React from "react";

import Assess from "@/../public/assess.png";
import df from "@/../public/df.jpg";
import passport from "@/../public/passport.jpg";
import sr from "@/../public/sr.jpg";
import ministry from "@/../public/ministry.png";
import ilo from "@/../public/ilo.png";
import Image from "next/image";
import { IoIosSearch } from "react-icons/io";
import KEPSA from "@/../public/KEPSA.png";
import UNDP from "@/../public/undp.jpg";
import ILO from "@/../public/ilo.png";
import Ministry from "@/../public/ministry.png";
import Microsoft from "@/../public/microsoft.png";
import Link from "next/link";

const MemberList = () => {
  const members = [
    {
      id: 1,
      title: "Kenya Private Sector Alliance (KEPSA)",
      logo: KEPSA,
      sector: "Transport",
      joiningYear: "2025",
      linkUrl: "https://kepsa.or.ke/",
    },
    {
      id: 2,
      title: "Microsoft",
      logo: Microsoft,
      sector: "Education",
      joiningYear: "2025",
      linkUrl: "https://www.microsoft.com/",
    },
    {
      id: 3,
      title: "International Labor Organization",
      logo: ILO,
      sector: "Agriculture",
      joiningYear: "2025",
      linkUrl: "https://www.ilo.org/",
    },
    {
      id: 4,
      title: "UNDP",
      logo: UNDP,
      sector: "Agriculture",
      joiningYear: "2025",
      linkUrl: "https://www.undp.org/kenya",
    },
    {
      id: 5,
      title: "Ministry",
      logo: ministry,
      sector: "Climate",
      joiningYear: "2025",
      linkUrl: "https://dseap.kepsa.or.ke/",
    },
    {
      id: 6,
      title: "Company F",
      logo: sr,
      sector: "Legal",
      joiningYear: "2025",
      linkUrl: "https://dseap.kepsa.or.ke/",
    },
  ];
  return (
    <div className="px-[2em]  xl:px-[5em] mt-[1em] bg-gray-100 py-[2em]">
      <h2 className=" mb-4 headerText text-center">Alliance Members</h2>
      <div className="">
        {/* search */}
        <div>
          <p className="mb-2 ">Search</p>
          <div
            className="flex justify-start mb-[2em] items-center gap-4 border 
        border-gray-400 w-[65%]  sm:w-[45%]  lg:w-[30%] xl:w-[20%] p-2 rounded-xl"
          >
            <IoIosSearch className="text-2xl font-bold " />
            <input
              type="text"
              placeholder="Search"
              style={{ outline: "none" }}
              className="w-full"
            />
          </div>
        </div>

        <p className="mt-[2em] mb-10 text-end">{members.length} results</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-10">
          {members.map((member) => (
            <Link key={member.id} href={member.linkUrl} target="_blank">
              <div>
                <div className="border-2 border-[#0067b8] h-[170px] w-auto flex justify-center items-center rounded-xl">
                  <Image
                    src={member.logo}
                    alt={member.title}
                    className="object-contain"
                    width={100}
                    height={100}
                  />
                </div>
                {/* <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="my-2 text-sm text-gray-600">
                      {member.joiningYear}
                    </p>
                    <p className="text-gray-700">{member.sector}</p>
                  </div>
                  <p>{member.title}</p>
                </div> */}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MemberList;
