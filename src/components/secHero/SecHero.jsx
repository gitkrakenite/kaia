"use client";

import React from "react";
import Pic1 from "@/../public/VR.jpg";
import Pic2 from "@/../public/frt.jpg";
import Pic3 from "@/../public/gh.jpg";
import Link from "next/link";
import Image from "next/image";
import styles from "./secHero.module.css";
import { useRouter } from "next/navigation";

const SecHero = () => {
  const router = useRouter();

  return (
    <div className="">
      <div className="flex flex-col xl:flex-row justify-between items-center gap-10 px-[2em]  xl:px-[5em] mt-[100px] mb-[50px] ">
        {/* text side */}
        <div className="flex-[0.5]">
          <div className="triangle h-[40px] w-[40px]"></div>
          <h2
            className=" text-3xl sm:text-6xl font-bold "
            style={{ lineHeight: "1.7em" }}
          >
            KENYA ARTIFICIAL INTELLIGENCE ALLIANCE
          </h2>
          <h2
            className="  text-3xl sm:text-6xl font-bold"
            style={{ lineHeight: "1.7em" }}
          >
            KAIA
          </h2>

          <p className="text-2xl mt-8 sm:mt-0  sm:max-w-4xl">
            KAIA is the central hub connecting stakeholders, aligning
            strategies, and building the guardrails for scalable, ethical, and
            transformative AI adoption across the nation.
          </p>

          <div className="mt-5 flex flex-col gap-2">
            <p className="text-md mb-5  max-w-2xl">
              Join us in shaping the future of AI in Kenya.
            </p>
            <div className="flex justify-center md:justify-start">
              <button
                className={styles.heroButton}
                onClick={() => router.push("/membershipform")}
              >
                Join Us Today
              </button>
            </div>
          </div>
        </div>
        {/* image side */}
        <div className="flex-[0.5] flex gap-3 items-center relative">
          <div className="hidden md:block blue-ribbon"></div>
          <div className="blue-ribbon mr-[200px]"></div>
          <div className="flex-[0.5] z-10">
            <Image
              src={Pic1}
              alt="AI Image"
              className="w-full h-auto rounded-sm"
            />
          </div>
          <div className="flex flex-col gap-2 flex-[0.5] z-10">
            <div className="">
              <Image
                src={Pic2}
                alt="AI Image"
                className="w-full h-auto  object-cover rounded-sm"
              />
            </div>
            <div className="">
              <Image
                src={Pic3}
                alt="AI Image"
                className="w-full h-auto  object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecHero;
