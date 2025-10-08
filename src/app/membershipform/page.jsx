"use client";
import React from "react";
import { useRouter } from "next/navigation";

const MembershipForm = () => {
  const router = useRouter();
  return (
    <div>
      <div className=" p-3 sm:p-[2em]">
        <button
          className="font-bold text-xl cursor-pointer"
          onClick={() => router.back()}
        >
          Back
        </button>
      </div>

      <div className=" w-[100%] md:w-[75%] lg:w-[55%] mx-auto my-[10px] sm:my-[3em] cardShadow p-[10px] sm:p-[3em] rounded-lg">
        <h1 className="text-5xl mb-3 font-bold">KAIA</h1>
        <h2 className="text-3xl mb-3 text-gray-600">
          Apply to be a member <span className="textItalic">of KAIA</span>
        </h2>
        <p className="text-gray-600 mb-8">
          Your application will be verified before approval. Filling this form
          does not guarantee membership.
        </p>

        <div>
          <form action="">
            {/* first and last name */}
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
            {/* company name */}
            <div className="flex flex-col gap-2 mb-8">
              <label
                htmlFor="companyName"
                className="font-semibold text-gray-600"
              >
                Organization Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                required
                className="border border-gray-400 p-2 rounded-md w-full"
              />
            </div>

            {/* category */}
            <div className="flex flex-col gap-2 mb-8">
              <label
                htmlFor="companyCategory"
                className="font-semibold text-gray-600"
              >
                Organization's Category <span className="text-red-500">*</span>
              </label>
              <select
                id="companyCategory"
                name="companyCategory"
                required
                className="border border-gray-400 p-2 rounded-md w-full"
              >
                <option value="">Select a category</option>
                <option value="non-profit">Non-Profit</option>
                <option value="for-profit">For-Profit</option>
                <option value="government">Government</option>
                <option value="educational">Educational</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* company website */}
            <div className="flex flex-col gap-2 mb-8">
              <label
                htmlFor="companyWebsite"
                className="font-semibold text-gray-600"
              >
                Organization Website <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="companyWebsite"
                name="companyWebsite"
                required
                className="border border-gray-400 p-2 rounded-md w-full"
              />
            </div>

            {/* company email */}
            <div className="flex flex-col gap-2 mb-8">
              <label htmlFor="email" className="font-semibold text-gray-600">
                Your Email (organization email){" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="border border-gray-400 p-2 rounded-md w-full"
              />
            </div>

            {/* your position */}
            <div className="flex flex-col gap-2 mb-8">
              <label htmlFor="position" className="font-semibold text-gray-600">
                Your Role in the organization{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="position"
                name="position"
                required
                className="border border-gray-400 p-2 rounded-md w-full"
              />
            </div>

            <button
              type="submit"
              className="bg-[#0067b8] text-white py-2 px-4 rounded-md hover:text-zinc-300 transition duration-300 cursor-pointer"
            >
              Submit Application
            </button>
          </form>
        </div>
        {/*  */}
      </div>
    </div>
  );
};

export default MembershipForm;
