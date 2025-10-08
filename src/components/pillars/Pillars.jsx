"use client";

import React from "react";
import styles from "./Pillars.module.css";
import Image from "next/image";
import Pic1 from "@/../public/gh.jpg";
import Pic2 from "@/../public/VR.jpg";
import Pic3 from "@/../public/df.jpg";
import Pic4 from "@/../public/sr.jpg";

const Pillars = () => {
  return (
    <div className="">
      <h2 className="text-3xl sm:text-5xl font-bold mb-8 text-zinc-800 text-center">
        Strategic Pillars
      </h2>
      <p className="text-xl text-zinc-600 text-center mb-[1em]">
        KAIA's mission is driven by four core pillars, forming the foundation of
        our work to ensure Kenya's AI ecosystem is ethical, innovative, and
        inclusive.
      </p>
      {/* pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="">
          <div className="aspect-square relative overflow-hidden rounded-md mb-3">
            <Image
              src={Pic1}
              alt="Pillar 1"
              layout="fill"
              className="object-cover w-full h-full"
            />
          </div>

          <h3 className="text-xl font-semibold mb-2">Policy & Governance</h3>
          <p className="text-gray-600">
            We develop the frameworks and guardrails for responsible AI. Our
            work ensures Kenya's AI strategies are aligned with global best
            practices on ethics, safety, and inclusivity, creating a trusted
            environment for innovation and investment.
          </p>
        </div>

        <div className="">
          <div className="aspect-square relative overflow-hidden rounded-md mb-3">
            <Image
              src={Pic2}
              alt="Pillar 2"
              layout="fill"
              className="object-cover w-full h-full"
            />
          </div>
          <h3 className="text-xl font-semibold mb-2">
            Skills & Capacity Building
          </h3>
          <p className="text-gray-600">
            We future-proof Kenya's workforce. By equipping youth and
            marginalized communities with cutting-edge AI skills, we are
            building a powerful talent pipeline to fuel emerging industries and
            create new economic opportunities for all.
          </p>
        </div>
        <div className="">
          <div className="aspect-square relative overflow-hidden rounded-md mb-3">
            <Image
              src={Pic3}
              alt="Pillar 3"
              layout="fill"
              className="object-cover w-full h-full"
            />
          </div>

          <h3 className="text-xl font-semibold mb-2">Innovation & Use Cases</h3>
          <p className="text-gray-600">
            We amplify made-in-Kenya AI solutions. This pillar identifies,
            supports, and scales transformative local innovations across key
            sectors like agriculture, healthcare, and finance, proving AI's
            tangible value for national development.
          </p>
        </div>
        <div className="">
          <div className="aspect-square relative overflow-hidden rounded-md mb-3">
            <Image
              src={Pic4}
              alt="Pillar 4"
              layout="fill"
              className="object-cover w-full h-full"
            />
          </div>
          <h3 className="text-xl font-semibold mb-2">
            Multi-stakeholder Collaboration
          </h3>
          <p className="text-gray-600">
            We unite the ecosystem. KAIA acts as the central hub, breaking down
            silos between government, industry, academia, and civil society to
            foster collaboration, share resources, and drive a cohesive national
            AI agenda.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Pillars;
