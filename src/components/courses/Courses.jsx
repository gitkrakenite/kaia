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

const Courses = () => {
  const handleClick = async () => {
    try {
      // First, navigate to the external URL
      window.location.href = "https://kepsa-dseap.azurefd.net/";
    } catch (error) {
      console.error("Navigation failed:", error);
    }
  };

  const courses = [
    {
      tag: "Organization Leader",
      title: "AI for Organizational Leaders",
      desc: "Equip yourself with AI knowledge to lead your organization into the future.",
      photo: Photo2,
    },

    {
      tag: "Generative AI Ethics",
      title: "Generative AI and Ethics",
      desc: "Explore the ethical implications of generative AI and  the urgency of addressing these challenges.",
      photo: Ethics,
    },

    {
      tag: "Trainer",
      title: "Intro to Generative AI for Trainers",
      desc: "Equip yourself with the knowledge to train others in generative AI.",
      photo: Data,
    },

    {
      tag: "Generative AI Productivity",
      title: "Build Your Generative AI Productivity Skills",
      desc: "Enhance your productivity skills with generative AI, provided by Microsoft and LinkedIn.",
      photo: Productivity,
    },
  ];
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
  return (
    <div>
      <div className="mt-[3em]">
        <h2 className="text-5xl text-center  mb-8 text-zinc-800 ">
          <span className="textItalic">Get ahead </span> with curated AI courses
        </h2>
        <p className="text-xl text-center text-zinc-600  mb-[1em] ">
          Explore a broad selection of top AI courses, handpicked to boost your
          skills and knowledge in this rapidly evolving field.
        </p>
        {/* <Link href="https://kepsa-dseap.azurefd.net/" className="text-center">
          <p className="text-blue-600 cursor-pointer ">See more courses</p>
        </Link> */}
      </div>
      {/* platforms */}
      <div className="mt-[1em]">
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
      </div>
      <div>
        <div className="mt-[1em]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 mt-5  mb-[3em]">
            {courses.map((topic, index) => (
              <div key={index} className="cardShadow p-3 rounded-lg">
                <Link
                  href="https://kepsa-dseap.azurefd.net/"
                  target="_blank"
                  style={{ color: "inherit" }}
                >
                  <Image
                    src={topic.photo}
                    alt=""
                    height={200}
                    width={400}
                    className="rounded-xl max-h-[200px] w-full"
                  />
                  <div className="mt-3 mb-3 flex justify-between items-center">
                    <p className="text-blue-600   font-semibold">{topic.tag}</p>
                    <p className="text-sm font-semibold text-gray-500">Free</p>
                  </div>
                  <p className="text-lg font-bold my-2 text-gray-600">
                    {topic.title}
                  </p>
                  <p className="text-md text-gray-600">{topic.desc}</p>
                  <div>
                    <div className="flex justify-between items-center mt-3">
                      <Image src={Mic} alt="" className="w-[85px]" />
                      <Image src={Linkedin} alt="" className="w-[85px]" />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
        {/*  */}
      </div>
      {/* assess */}
      {/* Assess Your skills */}
      <div className=" mt-0 sm:mt-[2em] flex flex-col md:flex-row justify-evenly items-center gap-[30px] md:gap-[70px]">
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
      </div>
      {/*  */}
    </div>
  );
};

export default Courses;
