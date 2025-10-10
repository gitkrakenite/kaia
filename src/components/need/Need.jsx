import React from "react";
import { FaHandPointRight } from "react-icons/fa";

import BackImg from "@/../public/sr.jpg";
import Image from "next/image";
import Link from "next/link";

const Need = () => {
  return (
    <div>
      <div className="relative w-full h-[92vh] sm:h-[72vh]  md:h-[68vh] lg:h-[62vh] xl:h-[60vh] overflow-hidden">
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
        <div className="absolute w-full h-full top-0 flex flex-col items-center justify-center px-[2em] xl:px-[5em]">
          <div>
            <h2 className="text-3xl sm:text-5xl font-bold mb-[1em] text-white text-center">
              The Opportunity
            </h2>
            <div>
              <div className="text-white flex items-center gap-4 mb-6">
                <p>
                  <FaHandPointRight className="text-2xl" />
                </p>
                <p style={{ lineHeight: "1.5em" }} className="sm:text-lg">
                  Artificial Intelligence is reshaping the global economy, with
                  the potential to add nearly $1.5 trillion to Africa's economy
                  by 2030. Kenya is already a frontrunner, with AI adoption
                  accelerating in agriculture, healthcare, and finance.
                </p>
              </div>

              <div className="text-white flex items-center gap-4 mb-6">
                <p>
                  <FaHandPointRight className="text-2xl" />
                </p>
                <p style={{ lineHeight: "1.5em" }} className="sm:text-lg">
                  However, our potential is limited by a fragmented ecosystem.
                  Isolated innovations, skill shortages, and uncoordinated
                  policies prevent Kenya from fully capturing this
                  transformative opportunity.
                </p>
              </div>

              <div className="text-white flex items-center gap-4 mb-6">
                <p>
                  <FaHandPointRight className="text-2xl" />
                </p>
                <p style={{ lineHeight: "1.5em" }} className="sm:text-lg">
                  KAIA is the answer. We are the unifying national framework
                  designed to bridge these gaps and orchestrate a cohesive,
                  powerful AI movement for Kenya.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Need;
