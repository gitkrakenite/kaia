"use client";
import Navbar from "@/components/navbar/Navbar";
import React from "react";
import Civil from "@/../public/civil.jpg";
import Research from "@/../public/research.jpg";
import Assess from "@/../public/assess.png";
import Image from "next/image";
import Footer from "@/components/footer/Footer";

const SpecificInsight = () => {
  const Insight = [
    {
      id: 1,
      title:
        "Why we invested in ChatCut: Professional filmmakers reimagining the future of video editing",
      desc: "Meet Kaiwen Li and Alima Strickland, the award-winning producer duo behind ChatCut, an AI-powered post-production tool designed to revolutionize the way creators edit dialogue-heavy videos quickly and efficiently.",
      content:
        "For Kaiwen and Alima, becoming startup founders was never part of the plan. For years, they crafted commercials for iconic brands like Chanel, Gucci, and Airbnb, and produced documentaries for Warner Bros Discovery and VICE Media. Their work earned them numerous accolades, including the Telly Award for Best Documentary Series (Bronze) in 2024. Their crime thriller short film was showcased at the Cannes Film Festival Short Film Corner and was an Official Selection at the Taipei Golden Horse Film Festival, one of Asia’s most prestigious film showcases.Their journey into entrepreneurship is driven by a pressing market need in video editing. For the documentaries and commercials they edit, the process typically takes 2 to 10 times the amount of time it takes to film. Editing remains an extremely manual, frame-by-frame process. Before AI became mainstream, that was simply the reality. But when AI speeds up other parts of the video production process, Kaiwen and Alima saw this as an opportunity to build something transformational.What added fuel to the fire is that although new “AI video editing” apps emerge frequently, most fundamentally misunderstand what editing truly entails. To many outsiders, editing seems limited to adding captions or removing ums and ahs. For documentary projects Kaiwen and Alima tackle, the shooting ratio is often 100-200:1, meaning they film 100 to 200 hours of footage to produce a 1-hour video.",
      author: "Nick Kioko",
      organization: "KEPSA",
      role: "Growth & Marketing Manager",
      authorPhoto: Assess,
      photos: [Civil, Research, Assess],
      createdAt: "September 22, 2025",
      linkUrl: "https://dseap.kepsa.or.ke/",
    },
  ];
  return (
    <div>
      <Navbar />
      <div className="px-[2em]  xl:px-[5em] mt-[10em]">
        <div>
          {Insight.map((item, index) => (
            <div key={index}>
              {/* top part */}
              <div className="flex justify-between items-center mb-[4em]">
                {/* text part */}
                <div className="flex-[0.5]">
                  <h2 className="font-semibold text-2xl mb-10">{item.title}</h2>
                  <p className="mb-10 text-lg">{item.desc}</p>
                  <div className="flex gap-8 items-center">
                    <Image
                      src={item.authorPhoto}
                      alt={item.author}
                      className="rounded-full h-[80px] w-[80px] object-cover"
                    />
                    <div>
                      <h2 className="font-semibold mb-1">{item.author}</h2>
                      <p className="italic ">{item.role}</p>
                      <p className="font-semibold mb-1">{item.organization}</p>
                      <p className="text-sm">{item.createdAt}</p>
                    </div>
                  </div>
                </div>
                {/* first photo side */}
                <div className="flex-[0.5]">
                  <Image
                    src={item.photos[0]}
                    alt="d"
                    className="w-[700px] h-auto rounded-xl object-cover"
                  />
                </div>
              </div>
              {/* body part */}
              <div className="w-[70%] mr-auto">
                <p>{item.content}</p>
              </div>
              <div>
                <p>Author</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <Footer />
      </div>
    </div>
  );
};

export default SpecificInsight;
