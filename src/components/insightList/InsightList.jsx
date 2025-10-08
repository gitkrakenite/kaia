import React from "react";

import Assess from "@/../public/assess.png";
import df from "@/../public/df.jpg";
import passport from "@/../public/passport.jpg";
import azure from "@/../public/azure.png";
import civil from "@/../public/civil.jpg";
import copilot from "@/../public/copilot.jpg";
import ethics from "@/../public/ethics.jpg";
import industry from "@/../public/industry.jpg";
import data from "@/../public/data.jpg";
import Image from "next/image";
import { IoIosSearch } from "react-icons/io";
import Link from "next/link";
import { MdKeyboardArrowRight } from "react-icons/md";

const InsightList = () => {
  const insights = [
    {
      id: 1,
      title: "title 1",
      desc: "default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).",
      author: "KEPSA",
      photo: Assess,
      createdAt: "September 22, 2025",
      linkUrl: "https://dseap.kepsa.or.ke/",
    },
    {
      id: 2,
      title: "title 2",
      desc: "default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).",
      author: "Microsoft",
      photo: passport,
      createdAt: "September 22, 2025",
      linkUrl: "https://dseap.kepsa.or.ke/",
    },
    {
      id: 3,
      title: "title 3",
      desc: "default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).",
      author: "ILO",
      photo: azure,
      createdAt: "September 22, 2025",
      linkUrl: "https://dseap.kepsa.or.ke/",
    },
    {
      id: 4,
      title: "title 4",
      desc: "default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).",
      author: "UNDP",
      photo: civil,
      createdAt: "September 22, 2025",
      linkUrl: "https://dseap.kepsa.or.ke/",
    },
    {
      id: 5,
      title: "title 5",
      desc: "default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).",
      author: "Microsoft",
      photo: industry,
      createdAt: "September 22, 2025",
      linkUrl: "https://dseap.kepsa.or.ke/",
    },
  ];
  return (
    <div className="px-[2em]  xl:px-[5em] mt-[2em]">
      <div className="">
        {/* search */}
        <p className="mb-2 ">Search</p>
        <div className="flex justify-start mb-[2em] items-center gap-4 border border-gray-400 w-[20%] p-2 rounded-xl">
          <IoIosSearch className="text-2xl font-bold " />
          <input
            type="text"
            placeholder="Search"
            style={{ outline: "none" }}
            className="w-full"
          />
        </div>

        <p className="mt-[2em] mb-10 text-end">{insights.length} results</p>
        <div className="grid grid-cols-4 gap-8 mb-10">
          {insights.map((insight) => (
            <div key={insight.id}>
              <div className="">
                <Image
                  src={insight.photo}
                  alt={insight.title}
                  className="object-cover max-h-[200px] w-[100%] rounded-tl-xl rounded-tr-xl"
                  // width={100}
                  // height={100}
                />
              </div>
              <div>
                <p className="mt-[8px] text-gray-600 font-semibold text-sm">
                  Insights
                </p>
              </div>

              <div className="">
                <p className="my-5  text-black text-lg">{insight.title}</p>
                <p className="text-gray-700">
                  {insight.desc.length > 120
                    ? insight.desc.substring(0, 120) + "..."
                    : insight.desc}
                </p>
              </div>
              <Link
                href={`/insights/${insight.id}`}
                className="flex items-center gap-1 mt-4 text-zinc-600 hover:text-zinc-800 font-medium"
              >
                <p className="">Read more</p>
                <MdKeyboardArrowRight className="text-xl mt-[2.2px] " />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InsightList;
