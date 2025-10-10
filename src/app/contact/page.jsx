"use client";
import Navbar from "@/components/navbar/Navbar";
import React from "react";

const Contact = () => {
  return (
    <div>
      <Navbar />
      <div className="mt-[6em]">
        <div className=" w-[100%] md:w-[75%] lg:w-[55%] mx-auto my-[10px] sm:my-[1em] cardShadow p-[10px] sm:p-[3em] rounded-lg">
          <h1 className="text-5xl mb-3 font-bold">KAIA</h1>
          <h2 className="text-3xl mb-3 text-gray-600">
            Request <span className="textItalic">information</span>
          </h2>
          <p className="text-gray-600 mb-1">Want to learn more about KAIA ?</p>
          <p className="text-gray-600 mb-1">
            Fill out the form below to receive more details about the initiative
          </p>
          <p className="text-gray-600 mb-8">
            Our team will get back to you as soon as possible.
          </p>

          <div>
            <form action="">
              {/* first and surname name */}
              <div className="flex justify-between gap-4 mb-8">
                <div className="flex flex-col gap-2  w-full">
                  <label
                    htmlFor="firstName"
                    className="font-semibold text-gray-600"
                  >
                    First Name of the contact person{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="first name"
                    required
                    className="border border-gray-400 p-2 rounded-md w-full"
                  />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label
                    htmlFor="surName"
                    className="font-semibold text-gray-600"
                  >
                    Surname of the contact person{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="surName"
                    name="surName"
                    placeholder="surname"
                    required
                    className="border border-gray-400 p-2 rounded-md w-full"
                  />
                </div>
              </div>

              {/* contact email */}
              <div className="flex flex-col gap-2 mb-8">
                <label htmlFor="email" className="font-semibold text-gray-600">
                  Email of the contact person
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="email address"
                  required
                  className="border border-gray-400 p-2 rounded-md w-full"
                />
              </div>

              {/* telephone */}
              <div className="flex flex-col gap-2 mb-8">
                <label htmlFor="tel" className="font-semibold text-gray-600">
                  Phone Number
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="tel"
                  name="tel"
                  placeholder="phone"
                  required
                  className="border border-gray-400 p-2 rounded-md w-full"
                />
              </div>

              {/* company name */}
              <div className="flex flex-col gap-2 mb-8">
                <label
                  htmlFor="companyName"
                  className="font-semibold text-gray-600"
                >
                  Organization Name
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  placeholder="name"
                  required
                  className="border border-gray-400 p-2 rounded-md w-full"
                />
              </div>

              {/* message */}
              <div className="flex flex-col gap-2 mb-8">
                <label
                  htmlFor="message"
                  className="font-semibold text-gray-600"
                >
                  Enter Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  id="message"
                  required
                  className="border border-gray-400 p-2 rounded-md w-full"
                  placeholder="message/request"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-[#0067b8] text-white py-2 px-4 rounded-md hover:text-zinc-300 transition duration-300 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
          {/*  */}
        </div>
      </div>
    </div>
  );
};

export default Contact;
