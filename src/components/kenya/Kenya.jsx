import React from "react";
import Pic1 from "@/../public/kaia.png";
import KEPSA from "@/../public/KEPSA.png";
import Mic from "@/../public/microsoft.png";
import Image from "next/image";

const Kenya = () => {
  return (
    <div className="mt-[5em] ">
      <div className="flex flex-col sm:flex-row gap-10 md:gap-20 items-center sm:w-[90%] md:w-[80%] xl:w-[70%] m-auto">
        <div>
          <Image
            src={Pic1}
            alt="Kenya"
            height={200}
            width={200}
            className="object-cover w-[700px] h-auto "
          />
        </div>
        {/* text side */}
        <div>
          <p className="text-gray-600 text-2xl" style={{ lineHeight: "1.8em" }}>
            We believe that Artificial Intelligence is the most transformative
            force of our generation, and that Kenya is poised to lead its
            ethical adoption in Africa.
          </p>
          <div className="mt-8">
            {/* <h3 className="font-semibold mb-5">Powered By</h3> */}
            {/* <div className="flex justify-center sm:justify-start gap-10 mt-3">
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
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Kenya;
