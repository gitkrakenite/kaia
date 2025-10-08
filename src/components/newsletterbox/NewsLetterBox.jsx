"use client";
import { useRouter } from "next/navigation";
import React from "react";
import Newsletter from "@/../public/newsletter.jpg";
import Image from "next/image";

const NewsLetterBox = () => {
  const router = useRouter();

  const handlenNewsletterForm = () => {
    router.push("/newsletterform");
  };

  return (
    <div className="bg-[#0067b8] text-white p-[3px] sm:p-[1em] lg:p-[2em] rounded-lg mb-[3em] w-[100%] md:w-[95%] lg:w-[85%] 2xl:w-[68%] mx-auto">
      <div className="flex flex-col md:flex-row gap-10 md:gap-3 items-center justify-between p-2 sm:p-6 rounded-lg ">
        <div className="flex-[0.5]">
          <h2
            className="text-4xl font-semibold mb-4 "
            style={{ lineHeight: "1.8em" }}
          >
            <span className="textItalic">
              KAIA insights delivered to your inbox
            </span>
          </h2>
          <p className="text-xl mb-8">
            Get the latest news and views from KAIA
          </p>
          <button
            onClick={() => handlenNewsletterForm()}
            className="bg-white text-[#0067b8] px-6 py-3 rounded-md font-semibold hover:bg-gray-200 transition duration-300 cursor-pointer"
          >
            Sign up to our newsletter
          </button>
        </div>
        <div className="flex-[0.5]">
          <Image
            src={Newsletter}
            alt="Newsletter"
            className="w-[500px] h-auto rounded-xl"
            height={300}
          />
        </div>
      </div>
    </div>
  );
};

export default NewsLetterBox;
