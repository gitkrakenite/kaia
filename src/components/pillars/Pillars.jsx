"use client";

import React, { useState } from "react";
import Image from "next/image";
import Pic1 from "@/../public/boardroom.jpg";
import Pic2 from "@/../public/study.jpg";
import Pic4 from "@/../public/df.jpg";
import Pic3 from "@/../public/sr.jpg";

const Pillars = () => {
  const [readMoreSkills, setReadMoreSkills] = useState(false);
  const [readMorePolicy, setReadMorePolicy] = useState(false);
  const [readMoreStakeholder, setReadMoreStakeholder] = useState(false);
  const [readMoreInnovation, setReadMoreInnovation] = useState(false);

  return (
    <div className="">
      <h2 className=" mb-4 text-center headerText">Strategic Pillars</h2>

      {/* pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Skills & Capacity Building */}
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

          <p className=" mb-2">
            We’re shaping Kenya’s AI-ready workforce.{" "}
            <span
              className="text-blue-600 cursor-pointer "
              onClick={() => setReadMoreSkills(!readMoreSkills)}
            >
              {readMoreSkills ? "Hide" : "More..."}
            </span>
          </p>
          {readMoreSkills && (
            <p className="text-md text-gray-700">
              By empowering organizations, government, youth and marginalized
              communities with transformative skills to drive innovation, unlock
              new industries, and expand economic opportunity nationwide.
            </p>
          )}
        </div>
        {/* Policy & Governance */}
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
          <p className=" mb-2">
            We design the frameworks to guide responsible AI development in
            Kenya.{" "}
            <span
              className="text-blue-600 cursor-pointer "
              onClick={() => setReadMorePolicy(!readMorePolicy)}
            >
              {readMorePolicy ? "Hide" : "More..."}
            </span>
          </p>
          {readMorePolicy && (
            <p className="text-md text-gray-700">
              By aligning national strategies with global standards on ethics,
              safety, and inclusivity, we foster a trusted environment for
              innovation and investment.{" "}
            </p>
          )}
        </div>
        {/* stakeholder collaboration */}
        <div className="">
          <div className="aspect-square relative overflow-hidden rounded-md mb-3">
            <Image
              src={Pic3}
              alt="Pillar 3"
              layout="fill"
              className="object-cover w-full h-full"
            />
          </div>

          <h3 className="text-xl font-semibold mb-2">
            Stakeholder Collaboration.
          </h3>
          <h3 className="mb-2">
            We engage and unite the ecosystem.{" "}
            <span
              className="text-blue-600 cursor-pointer "
              onClick={() => setReadMoreStakeholder(!readMoreStakeholder)}
            >
              {readMoreStakeholder ? "Hide" : "More..."}
            </span>
          </h3>
          {readMoreStakeholder && (
            <p className="text-md text-gray-700">
              By being the central hub for government, industry, academia and
              civil society, fostering collaboration and shared resources to
              drive a cohesive national AI agenda.
            </p>
          )}
        </div>
        {/* innovation and use case */}
        <div className="">
          <div className="aspect-square relative overflow-hidden rounded-md mb-3">
            <Image
              src={Pic4}
              alt="Pillar 4"
              layout="fill"
              className="object-cover w-full h-full"
            />
          </div>

          <h3 className="text-xl font-semibold mb-2">Innovation & Use Case</h3>
          <h3 className=" mb-2">
            We are propelling local AI solutions.{" "}
            <span
              className="text-blue-600 cursor-pointer "
              onClick={() => setReadMoreInnovation(!readMoreInnovation)}
            >
              {readMoreInnovation ? "Hide" : "More..."}
            </span>
          </h3>
          {readMoreInnovation && (
            <p className="text-md text-gray-700">
              We amplify made-in-Kenya AI solutions. This pillar identifies,
              supports, and scales transformative local innovations across key
              sectors like agriculture, healthcare, and finance, proving AI's
              tangible value for national development.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pillars;
