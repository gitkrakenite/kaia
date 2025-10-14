"use client";

import React from "react";
import styles from "./courses.module.css";
import Link from "next/link";
import Passport from "@/../public/passport.jpg";
import Fluency from "@/../public/fluency.png";
import Ethics from "@/../public/ethics.jpg";
import Productivity from "@/../public/productivity.jpg";
import Cyber from "@/../public/cybersecurity.jpg";
import Data from "@/../public/data.jpg";
import Azure from "@/../public/azure.png";
import Copilot from "@/../public/copilot.jpg";
import Photo2 from "@/../public/photo2.png";
import Image from "next/image";
import Mic from "@/../public/microsoft.png";
import Linkedin from "@/../public/linkedin.png";
import Assess from "@/../public/assess.png";

import { RiAiGenerate2 } from "react-icons/ri";
import { TbAlignRight2 } from "react-icons/tb";
import { CiTextAlignCenter } from "react-icons/ci";
import { GoNorthStar } from "react-icons/go";
import { IoChatbubblesOutline } from "react-icons/io5";
import { LiaBullseyeSolid } from "react-icons/lia";

const Courses = () => {
  const handleClick = async () => {
    try {
      // First, navigate to the external URL
      window.location.href = "https://kepsa-dseap.azurefd.net/";
    } catch (error) {
      console.error("Navigation failed:", error);
    }
  };

  const platform = [
    {
      id: 1,
      organization: "Microsoft",
      title: "AI Skills Navigator",
      link: "https://aiskillsnavigator.microsoft.com/en-us?industry=nonprofit",
    },
    {
      id: 2,
      organization: "KEPSA",
      title: "DSEAP Platform",
      link: "https://kepsa-dseap.azurefd.net/",
    },
    {
      id: 3,
      organization: "UNDP",
      title: "Regional Centre of Competence",
      link: "https://www.undp.org/kenya/africa-center-competence-digital-and-artificial-intelligence-skilling",
    },
  ];

  const contents = [
    {
      id: 1,
      icon: <RiAiGenerate2 size={24} className="text-[#0067b8]" />,
      title: "Generative AI and new scenarios",
      desc: "What it is, how it works, and which tools to use (Copilot, ChatGPT, Claude, Gemini). Opportunities and limitations of generative AI applied to the workplace.",
    },
    {
      id: 2,
      icon: <TbAlignRight2 size={24} className="text-[#0067b8]" />,
      title: "Ethics, safety and regulations",
      desc: "Risks, opportunities, and rules for the responsible and ethical use of AI: from the AI ​​Act to the GDPR, to ensure trust and competitiveness.",
    },
    {
      id: 3,
      icon: <CiTextAlignCenter size={24} className="text-[#0067b8]" />,
      title: "Effective prompts",
      desc: "Prompt engineering techniques for effective results: from marketing to data analysis, from documentation to decision-making.",
    },
    {
      id: 4,
      icon: <GoNorthStar size={24} className="text-[#0067b8]" />,
      title: "AI for productivity",
      desc: "Concrete applications of AI for business: marketing automation, customer service, predictive analytics, and document management.",
    },
    {
      id: 5,
      icon: <IoChatbubblesOutline size={24} className="text-[#0067b8]" />,
      title: "Intelligent agents",
      desc: "Autonomous systems that simplify complex processes, optimize workflows, and improve organizations' operational efficiency.",
    },
    {
      id: 6,
      icon: <LiaBullseyeSolid size={24} className="text-[#0067b8]" />,
      title: "Other resources",
      desc: "To best complete your learning path, discover",
      link: "https://aiskillsnavigator.microsoft.com/it-it",
    },
  ];
  return (
    <div>
      <div className="mt-[3em]">
        <h2 className="text-center  mb-8 headerText ">Training Content</h2>
        <p className="text-xl text-center text-zinc-600  mb-[1em] ">
          Explore our broad selection of curated AI courses from our partners
          for individuals, organizations, SME’s and much more.
        </p>

        <div className="grid  sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10  mb-[3em] mt-[2em] ">
          {contents.map((item) => (
            <div key={item.id}>
              <div className="flex gap-4">
                <div>{item.icon}</div>
                <div>
                  <h2>{item.title}</h2>
                  <p>
                    {item.desc}{" "}
                    {item.link && (
                      <Link
                        href={item.link}
                        target="_blank"
                        className="text-[#0067b8] underline"
                      >
                        additional training content and in-depth materials.
                      </Link>
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="https://kepsa-dseap.azurefd.net/"
          className="flex justify-center cursor-pointer"
        >
          <button className="bg-[#0067b8] text-white px-4 py-2 rounded-md cursor-pointer">
            Unlock your AI skills
          </button>
        </Link>

        {/* overflow content */}
        {/* <div className="relative mt-8 w-full h-[30vh] overflow-hidden">
          <div>
            <Image
              src={Passport}
              alt="AI Passport"
              className="w-full object-cover "
            />
          </div>
         
          <div className="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,.9)] " />
          
          <div className="absolute w-full h-full top-0 flex flex-col justify-center items-center px-5 text-white gap-5">
            <div>
              <h2
                className=" text-center text-6xl font-bold "
                style={{ lineHeight: "1.7em" }}
              >
                Unlock your AI skills
              </h2>
            </div>
          </div>
        </div> */}
      </div>

      {/* platforms */}
      {/* <div className="mt-[1em]">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {platform.map((item) => (
            <div key={item.id}>
              <div className="border border-[#0067b8] rounded-lg p-8">
                <Link href={item.link} target="_blank">
                  <h2 className="text-center text-3xl mb-4">
                    {item.organization}
                  </h2>
                  <h3 className="text-center text-blue-800">{item.title}</h3>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div> */}

      {/* assess */}
      {/* Assess Your skills */}
      {/* <div className=" mt-0 sm:mt-[2em] flex flex-col md:flex-row justify-evenly items-center gap-[30px] md:gap-[70px]">
        <div className="flex-[0.5]">
          <p className="text-3xl font-semibold">Assess your skills</p>
          <p className=" my-4 sm:my-16">
            Need help deciding where to start? Use the free Digital Skills
            Compass assessment to find the right place to begin learning. Answer
            a few quick questions and get a personalized action plan.
          </p>
          <a
            href="https://skills.ai4sp.org/"
            target="_blank"
            rel="noreferrer"
            className="bg-[#0067b8] text-white px-6 lg:px-10 py-3 rounded-md mt-4 lg:text-xl text-center"
          >
            Start the skills assessment
          </a>
        </div>
        <div className="flex-[0.5]">
          <Image src={Assess} alt="" />
        </div>
      </div> */}
      {/*  */}
    </div>
  );
};

export default Courses;
