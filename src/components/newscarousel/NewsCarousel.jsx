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
import Link from "next/link";

const NewsCarousel = () => {
  const items = [
    {
      id: 1,
      author: "KEPSA",
      title:
        "KEPSA Scale-Up Circle Entrepreneurs Dinner Sparks Entrepreneurial Growth in the Kenyan Tech Space",
      desc: "On 25th September 2025, Kenya Private Sector Alliance (KEPSA), facilitated a scale-up circle networking dinner held in Nairobi and attracted 23 entrepreneurs. The networking dinner, themed “Tech, Capital, and Growth,” explored how tech founders are building scalable solutions for African markets and what stands in their way.",
      image: Pic1,
      date: "August 25, 2025",
    },
    {
      id: 2,
      author: "KEPSA",
      title: "TEXTILE & APPAREL ROUNDTABLE ON THE SIDELINES OF UNGA",
      desc: "The top 10 U.S. retailers and importers of apparel, along with the American Apparel & Footwear Association (AAFA), met with Hon. Lee Kinyanjui, Cabinet Secretary, Ministry of Investments, Trade, and Industry (MITI) in New York on 24th September 2025. Kenya Inv",
      image: Pic2,
      date: "September 1, 2025",
    },
    {
      id: 3,
      author: "KEPSA",
      title:
        "KEPSA AND DEL MONTE KENYA ENGAGE ON POLICY AND INVESTMENT EXPANSION",
      desc: "During the meeting, KEPSA acknowledged Del Monte's status as a reputable and compliant investor in Kenya, exhibiting high ethical standards. As a member of KEPSA, Del Monte will receive support on relevant policy and regulatory issues to facilitate fair resolutions with key stakeholders.",
      image: Pic3,
      date: "September 11, 2025",
    },
    {
      id: 4,
      author: "UNDP",
      title:
        "MAGDALENE MUTHEE TURNING CRISIS INTO OPPORTUNITY WITH MOSORO AFYA",
      desc: "Magdalene Muthee, a 32-year-old entrepreneur, is a living testament to resilience and innovation. In 2020, at the height of the COVID-19 pandemic, her business was born out of necessity.",
      image: Pic4,
      date: "October 1, 2025",
    },
  ];

  //states for news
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
    <div className="mt-[1em] sm:mt-[4em] mb-[4em] pt-[2em]">
      <div className="px-[2em]  xl:px-[5em] my-[25px] text-center">
        <h2 className="mb-3 headerText">News and Events</h2>
        <p className="text-xl text-zinc-600  mb-[1em] ">
          Stay updated with our news and events.
        </p>

        <Link href="/newsletterform">
          <button className="bg-[#0067b8] text-white px-6 py-3 rounded-md font-semibold  transition duration-300 cursor-pointer text-sm">
            Sign up to our newsletter
          </button>
        </Link>
      </div>
      {/* News */}
      <div className="px-[2em]  xl:px-[3em] mb-4 flex justify-end sm:justify-start text-zinc-600 font-medium cursor-pointer">
        <Link
          href="/news"
          className="border border-gray-500 p-2 ml-6 rounded-xl"
        >
          <p>More News</p>
        </Link>
      </div>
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
              className="flex-shrink-0 relative px-5 "
              style={{ width: `${100 / visibleItems}%` }}
            >
              <div className="rounded-xl overflow-hidden h-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  className="w-full h-50 sm:h-70 object-cover"
                />
                <div className="p-4">
                  <p className="text-sm text-gray-500 mb-4">{item.date}</p>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 text-gray-600">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {item.desc.length > 140
                      ? item.desc.slice(0, 140) + "..."
                      : item.desc}
                  </p>
                  <div className="flex items-center gap-1 mt-4 text-zinc-600 hover:text-zinc-800 font-medium">
                    <p className="">Read more</p>
                    <MdKeyboardArrowRight className="text-xl mt-[2.2px] " />
                  </div>
                </div>
              </div>
              <div />
              {/* Vertical Divider */}
              {index !== items.length - 1 && (
                <div className="absolute top-0 right-0 w-[1px] h-full bg-black "></div>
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
      <div className="my-3" />
    </div>
  );
};

export default NewsCarousel;
