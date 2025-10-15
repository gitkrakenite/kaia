"use client";

import Image from "next/image";
import React from "react";
import Govern from "@/../public/regulations.jpg";
import Industry from "@/../public/industry.jpg";
import research from "@/../public/research.jpg";
import startup from "@/../public/startup.jpg";
import civil from "@/../public/civil.jpg";
import Speech from "@/../public/speech.jpg";

const WhyJoin = () => {
  const benefits = [
    {
      title: "For Government & Policymakers",
      photo: Speech,
      points: [
        {
          title: "Shape National AI Strategy",
          description:
            "Play a central role in developing coherent, ethical, and forward-thinking AI policies and regulatory frameworks that foster innovation while protecting public interest.",
        },
        {
          title: "Access Expert Insights",
          description:
            "Tap into a consolidated pool of knowledge from industry, academia, and civil society to inform evidence-based decision-making.",
        },
        {
          title: "Drive Public Service Innovation",
          description:
            "Discover and scale proven AI use cases that can improve service delivery, optimize operations, and enhance citizen engagement across various ministries.",
        },
        {
          title: "Align with Global Standards",
          description:
            "Ensure Kenya's AI governance is synchronized with international best practices, positioning the country as a responsible global digital leader.",
        },
      ],
    },
    {
      title: "For Industry & Private Sector",
      photo: Industry,
      points: [
        {
          title: "Influence the Regulatory Landscape",
          description:
            "Advocate for policies that enable business growth and create a predictable environment for AI investment and deployment.",
        },
        {
          title: "Discover Talent & Partnerships",
          description:
            "Connect directly with a vetted pipeline of AI-skilled graduates, researchers, and innovative startups for collaboration, recruitment, and co-creation.",
        },
        {
          title: "Showcase Your Solutions",
          description:
            "Amplify your AI products and success stories to a targeted audience of potential clients, partners, and investors, enhancing your brand's leadership.",
        },
        {
          title: "Mitigate Risk & Build Trust",
          description:
            "Access resources and frameworks for responsible AI, helping you deploy technologies ethically and build consumer trust.",
        },
      ],
    },
    {
      title: "For Academia & Researchers",
      photo: research,
      points: [
        {
          title: "Translate Research into Impact",
          description:
            "Bridge the gap between theory and practice by connecting your research with real-world problems and partners in industry and government.",
        },
        {
          title: "Access Data & Funding Opportunities",
          description:
            "Get preferential access to curated datasets, industry challenges, and information on grants and funding for applied AI research.",
        },
        {
          title: "Curriculum Development",
          description:
            "Collaborate to shape modern, industry-relevant AI curricula and ensure the next generation of talent is equipped with the skills the market needs.",
        },
        {
          title: "Network with Peers & Experts",
          description:
            "Engage in multidisciplinary forums with leading local and international AI thinkers to spark new ideas and collaborations.",
        },
      ],
    },
    {
      title: "For Startups & Developers",
      photo: startup,
      points: [
        {
          title: "Gain Visibility & Credibility",
          description:
            "Showcase your innovative solutions on a national platform, attracting potential customers, investors, and strategic partners.",
        },
        {
          title: "Access Mentorship & Resources",
          description:
            "Receive guidance from seasoned experts in business, technology, and regulation to navigate growth challenges and avoid common pitfalls.",
        },
        {
          title: "Find Pilot Project Opportunities",
          description:
            "Connect with large corporates and government agencies looking to pilot new AI technologies, providing you with a crucial first customer and case study.",
        },
        {
          title: "Stay Ahead of the Curve",
          description:
            "Get early insights into market trends, policy changes, and emerging technologies to keep your offerings competitive.",
        },
      ],
    },
    {
      title: "For Civil Society & NGOs",
      photo: civil,
      points: [
        {
          title: "Advocate for Ethical AI",
          description:
            "Ensure that community voices, inclusivity, and human rights are central to the development and deployment of AI in Kenya.",
        },
        {
          title: "Monitor AI Impact",
          description:
            "Participate in working groups to help assess the societal impact of AI technologies and hold stakeholders accountable.",
        },
        {
          title: "Bridge the Digital Divide",
          description:
            "Collaborate on initiatives aimed at ensuring AI benefits are widespread, focusing on digital literacy and access for marginalized communities.",
        },
        {
          title: "Access Knowledge for Advocacy",
          description:
            "Leverage Kenya AI Skilling Alliance's research and resources to build informed, powerful campaigns around responsible AI.",
        },
      ],
    },
  ];

  return (
    <div className="mt-[1em] p-5 ">
      {/*  */}
      <h2 className=" mb-4 headerText text-center">Why Join the Alliance</h2>
      <p className="text-xl  text-center mb-[1em]">
        The Kenya AI Skilling Alliance offers unique value to every stakeholder
        across the ecosystem. Discover how you can collaborate and contribute to
        the mission.
      </p>
      {/*  */}
      <div className=" w-[100%] md:w-[90%] lg:w-[75%] 2xl:w-[60%] mx-auto mt-[3em] ">
        <div>
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-center mb-[1em]"
            >
              {index % 2 === 0 ? (
                <>
                  {/* image side */}
                  <div className="flex-[0.5]">
                    <Image
                      src={benefit.photo}
                      alt={benefit.title}
                      className="h-full w-full object-cover rounded-md"
                    />
                  </div>

                  {/* vertical line separator */}
                  <div
                    className="hidden sm:block"
                    style={{
                      borderLeft: "2px solid #ccc",
                      height: "240px",
                      margin: "0 18px",
                    }}
                  />

                  {/* text side */}
                  <div className="flex-[0.5]">
                    <h3 className="mt-4 sm:mt-0 text-xl font-bold text-[#0067b8] mb-8 underline">
                      {benefit.title}
                    </h3>
                    <ul className="space-y-4">
                      {benefit.points.map((point, idx) => (
                        <li key={idx} className="flex flex-col gap-2">
                          <h4 className="font-semibold text-zinc-800">
                            {point.title}
                          </h4>
                          <p className="text-zinc-600">{point.description}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <>
                  {/* text side */}
                  <div className="flex-[0.5]">
                    <h3 className="text-xl font-bold text-[#0067b8] mb-8 underline">
                      {benefit.title}
                    </h3>
                    <ul className="space-y-4">
                      {benefit.points.map((point, idx) => (
                        <li key={idx} className="flex flex-col gap-2">
                          <h4 className="font-semibold text-zinc-800">
                            {point.title}
                          </h4>
                          <p className="text-zinc-600">{point.description}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* vertical line separator */}
                  <div
                    className="hidden sm:block"
                    style={{
                      borderLeft: "2px solid #ccc",
                      height: "240px",
                      margin: "0 18px",
                    }}
                  />

                  {/* image side */}
                  <div className="flex-[0.5] mt-5 sm:mt-0">
                    <Image
                      src={benefit.photo}
                      alt={benefit.title}
                      className="h-full w-full object-cover rounded-md"
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/*  */}
      </div>
    </div>
  );
};

export default WhyJoin;
