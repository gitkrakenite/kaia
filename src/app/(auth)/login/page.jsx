"use client";
import Navbar from "@/components/navbar/Navbar";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const Login = () => {
  const [seePass, setSeePass] = useState(false);

  return (
    <div>
      <Navbar />
      <div className="mt-[8em]" />
      <div className=" w-[100%] md:w-[75%] lg:w-[35%] mx-auto my-[10px] sm:my-[3em] cardShadow p-[15px] sm:p-[3em] rounded-lg">
        <h1 className="text-5xl mb-3 font-bold">KAIA</h1>
        <h2 className="text-3xl mb-3 text-gray-600">Sign In To Proceed</h2>
        <p className="text-gray-600 mb-8">
          If you don't have an account, please contact admin
        </p>

        <div>
          <form action="">
            {/* email */}
            <div className="flex flex-col gap-2 mb-8">
              <label htmlFor="email" className="font-semibold text-gray-600">
                Your Email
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

            {/* password */}
            <div className="flex gap-6 items-center mb-8">
              <div className=" w-[90%] flex flex-col ">
                <label
                  htmlFor="password"
                  className="font-semibold text-gray-600"
                >
                  Your Password
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type={seePass ? "text" : "password"}
                  id="password"
                  name="password"
                  required
                  className="border border-gray-400 p-2 rounded-md w-full"
                />
              </div>
              <div>
                <p>
                  {seePass ? (
                    <AiOutlineEyeInvisible
                      className="text-3xl cursor-pointer"
                      title="see password"
                      onClick={() => setSeePass(false)}
                    />
                  ) : (
                    <AiOutlineEye
                      className="text-3xl cursor-pointer"
                      title="see password"
                      onClick={() => setSeePass(true)}
                    />
                  )}
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="bg-[#0067b8] text-white py-2 px-4 rounded-md hover:text-zinc-300 transition duration-300 cursor-pointer"
            >
              Sign In
            </button>
          </form>
        </div>
        {/*  */}
      </div>
      {/*  */}
    </div>
  );
};

export default Login;
