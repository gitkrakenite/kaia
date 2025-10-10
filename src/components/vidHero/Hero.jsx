"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import styles from "./hero.module.css";
import Pic1 from "@/../public/df.jpg";
import Link from "next/link";
import { useRouter } from "next/navigation";
// import Bg1 from "@/../public/bg1.mp4";
// import Bg2 from "@/../public/bg2.mp4";
// import Bg3 from "@/../public/bg3.mp4";

const VidHero = () => {
  const router = useRouter();

  const handleMembershipForm = () => {
    router.push("/membershipform");
  };

  const videos = ["/bg1.mp4", "/bg2.mp4", "/bg3.mp4"];
  const [currentVideo, setCurrentVideo] = useState(0);
  // cycle videos every 10s
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentVideo((prev) => (prev + 1) % videos.length);
  //   }, 10000); // change video every 10s
  //   return () => clearInterval(interval);
  // }, []);

  return (
    <div className="">
      <div className="relative w-full h-[98vh] overflow-hidden">
        {/* background video */}
        <video
          //key={currentVideo} // ensures reload when video index changes
          //src={videos[currentVideo]}
          src={videos[2]}
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        />

        {/* dark overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/80" />

        {/* content overlay */}
        <div className="absolute w-full h-full top-0 flex flex-col justify-center items-center px-2 sm:px-5 text-white gap-5">
          <div>
            <h2
              className="text-center text-3xl md:text-5xl lg:text-6xl font-bold"
              style={{ lineHeight: "1.7em" }}
            >
              KENYA ARTIFICIAL INTELLIGENCE ALLIANCE
            </h2>
            <h2
              className="text-center text-3xl md:text-5xl lg:text-6xl font-bold"
              style={{ lineHeight: "1.7em" }}
            >
              KAIA
            </h2>
          </div>
          <p className=" text-xl md:text-2xl text-center max-w-4xl">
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
                onClick={() => handleMembershipForm()}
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

export default VidHero;
