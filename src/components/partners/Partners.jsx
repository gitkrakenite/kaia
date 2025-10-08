import React from "react";
import Mic from "@/../public/microsoft.png";
import KEPSA from "@/../public/KEPSA.png";
import Image from "next/image";

import ministry from "@/../public/ministry.png";
import ilo from "@/../public/ilo.png";
import undp from "@/../public/undp.jpg";

const Partners = () => {
  return (
    <div className="mt-[5em]">
      <div>
        <h2 className="text-5xl text-center  mb-8 text-zinc-800 ">
          Our Top <span className="textItalic">Partners</span>
        </h2>

        <div className="flex flex-wrap justify-center  gap-10 mt-3">
          <Image
            src={ministry}
            alt="ministry"
            height={100}
            width={300}
            className="object-contain"
          />
          <Image
            src={KEPSA}
            alt="kepsa"
            height={50}
            width={80}
            className="object-contain"
          />
          <Image
            src={Mic}
            alt="microsoft"
            height={100}
            width={220}
            className="object-contain"
          />
          <Image
            src={ilo}
            alt="ilo"
            height={100}
            width={220}
            className="object-contain"
          />
          <Image
            src={undp}
            alt="undp"
            height={100}
            width={200}
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Partners;
