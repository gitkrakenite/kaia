"use client";

import React, { useEffect, useState } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { IoIosArrowRoundBack } from "react-icons/io";
import Pic1 from "@/../public/passport.jpg";
import Pic2 from "@/../public/ethics.jpg";
import Pic3 from "@/../public/azure.png";
import Pic4 from "@/../public/copilot.jpg";
import Mic from "@/../public/microsoft.png";
import Linkedin from "@/../public/linkedin.png";
import Image from "next/image";
import { useRouter } from "next/router";
import { MdKeyboardArrowRight } from "react-icons/md";

const Insights = () => {
  const items = [
    {
      id: 1,
      author: "KEPSA",
      title: "Career Essentials in Generative AI",
      desc: "Learn essential skills in generative AI, brought to you by Microsoft and LinkedIn.",
      image: Pic1,
    },
    {
      id: 2,
      author: "ILO",
      title: "Generative AI Ethics",
      desc: "Explore the ethical implications of generative AI and understand the urgency of addressing these challenges.",
      image: Pic2,
    },
    {
      id: 3,
      author: "Microsoft",
      title: "Microsoft Azure AI Fundamentals",
      desc: "Artificial Intelligence (AI) empowers amazing new solutions and experiences; and Microsoft Azure provides easy to use services to help you get started.",
      image: Pic3,
    },
    {
      id: 4,
      author: "UNDP",
      title: "Accelerate app development by using Github Copilot",
      desc: "Learn how to leverage Github Copilot to enhance your app development process.",
      image: Pic4,
    },
  ];

  const [current, setCurrent] = useState(0);
  const [visibleItems, setVisibleItems] = useState(3);

  // Adjust visible items based on screen width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleItems(1);
      } else if (window.innerWidth < 1024) {
        setVisibleItems(2);
      } else {
        setVisibleItems(3);
      }
    };

    handleResize(); // set on load
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    if (current < items.length - visibleItems) {
      setCurrent((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
    }
  };

  return (
    <div className="mt-[1em] sm:mt-[5em] mb-[5em]">
      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <h2 className="text-5xl  mb-8 text-zinc-800 ">
          <span className="textItalic">Get ahead </span> with Insights from KAIA
        </h2>
        <p className="text-xl text-zinc-600  mb-[1em] lg:w-[65%] 2xl:w-[40%]">
          Stay informed with the latest trends and insights in AI and technology
          from KAIA's partners.
        </p>
      </div>
      {/*  */}
      <div className="relative w-full overflow-hidden px-[1.7em]  xl:px-[3.9em]">
        {/* Slider Track */}
        <div
          className="flex transition-transform duration-500"
          style={{
            transform: `translateX(-${current * (100 / visibleItems)}%)`,
          }}
        >
          {items.map((item, index) => (
            <div
              key={item.id}
              className="flex-shrink-0 relative px-3 "
              style={{ width: `${100 / visibleItems}%` }}
            >
              <div className="bg-white shadow-lg rounded-xl overflow-hidden h-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  className="w-full h-40 sm:h-48 object-cover"
                />
                <div className="p-4">
                  <p className="text-sm text-gray-500 mb-4">
                    {item.author} . Insight
                  </p>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 text-gray-600">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {item.desc.length > 70
                      ? item.desc.slice(0, 70) + "..."
                      : item.desc}
                  </p>
                  <div className="flex items-center gap-1 mt-4 text-zinc-600 hover:text-zinc-800 font-medium">
                    <p className="">Read more</p>
                    <MdKeyboardArrowRight className="text-xl mt-[2.2px] " />
                  </div>
                </div>
              </div>
              {/* Vertical Divider */}
              {index !== items.length - 1 && (
                <div className="absolute top-0 right-0 w-[1px] h-full bg-black"></div>
              )}
            </div>
          ))}
        </div>

        {/* Controls - bottom right */}
        <div className="absolute bottom-4 right-4 flex items-center space-x-3">
          <button
            onClick={prevSlide}
            className=" p-2 rounded-full shadow bg-gray-200 hover:bg-gray-300 cursor-pointer"
          >
            <IoIosArrowRoundBack className="w-8 h-8" />
          </button>
          <button
            onClick={nextSlide}
            className=" p-2 rounded-full shadow bg-gray-200 hover:bg-gray-300 cursor-pointer"
          >
            <IoIosArrowRoundForward className="w-8 h-8" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-4 space-x-2">
          {Array.from({ length: items.length - visibleItems + 1 }).map(
            (_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-3 h-3 rounded-full ${
                  idx === current ? "bg-black" : "bg-gray-400"
                }`}
              ></button>
            )
          )}
        </div>
      </div>
      {/*  */}
    </div>
  );
};

export default Insights;
