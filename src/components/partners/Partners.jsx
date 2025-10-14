import React from "react";
import Mic from "@/../public/microsoft.png";
import KEPSA from "@/../public/KEPSA.png";
import Image from "next/image";

import ministry from "@/../public/ministry.png";
import ilo from "@/../public/ilo.png";
import undp from "@/../public/undp.jpg";

const Partners = () => {
  return (
    <div className="mt-[3em]">
      <div>
        <h2 className=" text-center  mb-8 headerText ">In Partnership with</h2>

        <div className="flex flex-wrap justify-center items-center gap-10 mt-3">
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
            className="object-contain h-[80px] w-[120px]"
          />
          <Image
            src={Mic}
            alt="microsoft"
            className="object-contain h-[100px] w-[130px]"
          />
          <Image
            src={ilo}
            alt="ilo"
            className="object-contain h-[50px] w-[120px]"
          />
          <Image
            src={undp}
            alt="undp"
            className="object-contain h-[90px] w-[120px]"
          />
        </div>
      </div>
    </div>
  );
};

export default Partners;
