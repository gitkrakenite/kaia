"use client";
import React, { useEffect, useState } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { IoIosArrowRoundBack } from "react-icons/io";
import Pic1 from "@/../public/passport.jpg";
import Pic2 from "@/../public/ethics.jpg";
import Pic3 from "@/../public/azure.png";
import Pic4 from "@/../public/copilot.jpg";
import Image from "next/image";
import Link from "next/link";
import { IoLocationSharp } from "react-icons/io5";
import { MdDateRange, MdKeyboardArrowRight } from "react-icons/md";

const EventsCarousel = () => {
  const items = [
    {
      id: 1,
      title: "AI for Good Summit 2024",
      date: "March 15, 2023",
      desc: "Join us for a day of insightful discussions and networking with AI professionals.",
      image: Pic4,
      venue: "Sarit Centre, Nairobi, Kenya",
    },
    {
      id: 2,
      title: "PowerBI Conference 2024",
      date: "June 15, 2024",
      desc: "Join us for a day of insightful discussions and networking with AI professionals.",
      image: Pic3,
      venue: "Virtual Event",
    },
    {
      id: 3,
      title: "Azure AI Workshop",
      date: "September 10, 2024",
      desc: "Hands-on workshop to explore Azure AI services and solutions.",
      image: Pic2,
      venue: "iHub, Nairobi, Kenya",
    },
    {
      id: 4,
      title: "Generative AI Ethics Seminar",
      date: "November 5, 2024",
      desc: "Explore the ethical implications of generative AI and understand the urgency of addressing these challenges.",
      image: Pic1,
      venue: "Virtual Event",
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
    <div className="pb-[4em]">
      {/* Events */}
      <div className="px-[2em]  xl:px-[3em] mb-4 ml-6 flex justify-end sm:justify-start text-zinc-600 font-medium cursor-pointer ">
        <Link href="/news" className="border border-gray-500 p-2 rounded-xl">
          <p>All Events</p>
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
              <Link href="">
                <div className=" rounded-xl overflow-hidden h-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    className="w-full h-40 sm:h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="text-sm text-gray-500 mb-4">Event</p>
                    <h3 className="text-base sm:text-lg font-semibold mb-2 text-gray-600">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {item.desc.length > 70
                        ? item.desc.slice(0, 70) + "..."
                        : item.desc}
                    </p>
                    <div className="mt-4">
                      <div className="flex items-center gap-3  text-gray-500 mb-2">
                        <MdDateRange className="text-lg text-[#0067b8]" />
                        <p className="text-sm">{item.date}</p>
                      </div>
                      <div className="flex items-center gap-3  text-gray-500 mb-2">
                        <IoLocationSharp className="text-lg text-[#0067b8]" />
                        <p className="text-sm">{item.venue}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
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

export default EventsCarousel;
