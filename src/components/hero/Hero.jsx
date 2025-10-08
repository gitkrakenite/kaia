"use client";

import Image from "next/image";
import React from "react";
import styles from "./hero.module.css";
import Pic1 from "@/../public/df.jpg";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Hero = () => {
  const router = useRouter();

  const handleMembershipForm = () => {
    router.push("/membershipform");
  };

  return (
    <div>
      <div className="relative">
        <div className={styles.imageContainer}>
          <Image
            src={Pic1}
            alt="nature"
            className="w-full object-cover "
            layout="fill"
          />
        </div>
        {/* overlay div */}
        <div className="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,.9)] " />

        <div className="absolute w-full h-full top-0 flex flex-col justify-center items-center px-5 text-white gap-5">
          <div>
            <h2
              className=" text-center text-6xl font-bold "
              style={{ lineHeight: "1.7em" }}
            >
              KENYA ARTIFICIAL INTELLIGENCE ALLIANCE
            </h2>

            <h2
              className=" text-center text-6xl font-bold"
              style={{ lineHeight: "1.7em" }}
            >
              KAIA
            </h2>
          </div>
          <p className="text-2xl text-center max-w-4xl">
            KAIA is the central hub connecting stakeholders, aligning
            strategies, and building the guardrails for scalable, ethical, and
            transformative AI adoption across the nation.
          </p>

          <div className="mt-5 flex flex-col gap-2">
            <p className="text-md mb-5 text-center max-w-2xl">
              Join us in shaping the future of AI in Kenya.
            </p>
            <div className="flex justify-center gap-5 mt-4">
              <p
                className={styles.heroButton}
                onClick={() => console.log("clicked")}
              >
                Join Us Today
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
