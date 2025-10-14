"use client";
import React from "react";
import { useRouter } from "next/navigation";

const NewsletterForm = () => {
  const router = useRouter();
  return (
    <div>
      <div className=" p-[8px] sm:p-[2em]">
        <button
          className="font-bold text-xl cursor-pointer"
          onClick={() => router.back()}
        >
          Back
        </button>
      </div>

      <div className=" w-[100%] md:w-[75%] lg:w-[55%] mx-auto my-[10px] sm:my-[3em] cardShadow p-[10px] sm:p-[3em] rounded-lg">
        <h1 className="text-5xl mb-3 font-bold">Kenya AI Skilling Alliance</h1>
        <h2 className="text-3xl mb-8 text-gray-600">
          Subscribe to our Newsletter
        </h2>

        <div>
          <form action="">
            <div className="flex justify-between gap-4 mb-8">
              <div className="flex flex-col gap-2  w-full">
                <label
                  htmlFor="firstName"
                  className="font-semibold text-gray-600"
                >
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  className="border border-gray-400 p-2 rounded-md w-full"
                />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label
                  htmlFor="lastName"
                  className="font-semibold text-gray-600"
                >
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  className="border border-gray-400 p-2 rounded-md w-full"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-8">
              <label htmlFor="email" className="font-semibold text-gray-600">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="border border-gray-400 p-2 rounded-md w-full"
              />
            </div>

            {/* agree to receive */}
            <div className="flex items-center gap-2 mb-8">
              <input type="checkbox" id="agree" name="agree" required />
              <label htmlFor="agree">
                I agree to receive the Kenya AI Skilling Alliance newsletter and
                other promotional materials.
              </label>
            </div>

            <div className="text-sm text-gray-600 mb-8">
              <p className="mb-4">
                You can unsubscribe from these communications at any time. For
                more information on how to unsubscribe,
              </p>
              <p>
                By clicking submit below, you consent to the allow Kenya AI
                Skilling Alliance to store and process the personal information
                submitted above to provide you the content requested.
              </p>
            </div>

            <button
              type="submit"
              className="bg-[#0067b8] text-white py-2 px-4 rounded-md hover:text-zinc-300 transition duration-300 cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
        {/*  */}
      </div>
    </div>
  );
};

export default NewsletterForm;
