"use client";

import Link from "next/link";
import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import styles from "./navbar.module.css";
import Logo from "@/../public/kaii.png";
import Image from "next/image";

const Navbar = () => {
  const Navlinks = [
    { id: 1, title: "Home", goTo: "/" },
    // { id: 2, title: "About", goTo: "/about" },
    { id: 3, title: "Membership", goTo: "/membership" },
    // { id: 4, title: "Events", goTo: "#" },
    // { id: 5, title: "Insights", goTo: "/insights" },
    { id: 7, title: "AI Learning", goTo: "/learn" },
    { id: 9, title: "Events", goTo: "/events" },
    { id: 8, title: "News", goTo: "/news" },
    { id: 5, title: "Contact Us", goTo: "/contact" },
    // { id: 6, title: "Account", goTo: "/login" },
  ];

  const [toggle, setToggle] = useState(false);
  const [active, setActive] = useState("");

  return (
    <div>
      {/* desktop navbar */}
      <div
        className={` hidden xl:block py-[20px] top-0 left-0 fixed w-full px-[2em]  xl:px-[5em] z-20`}
        style={{
          background: "rgba(247, 240, 240, 0.9)",
          backdropFilter: "blur(4px)",
          // zIndex: 2,
        }}
      >
        <div className="flex justify-between items-center">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src={Logo} alt="" className="h-10 w-10 object-contain" />
              <h2 className="font-bold text-2xl text-gray-600">
                AI Skilling Alliance
              </h2>
            </Link>
          </div>
          <div>
            <ul className="flex gap-[30px]">
              {Navlinks.map((item) => (
                <li
                  key={item.id}
                  className={` 
                  hover:text-[#0067b8] text-inherit no-underline cursor-pointer`}
                >
                  <Link
                    prefetch
                    href={item.goTo}
                    className={`${
                      item.title === active ? "text-[#0067b8]" : "text-inherit"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="https://skills.ai4sp.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#0067b8] text-white px-3 lg:px-3 py-2 rounded-md text-md text-center"
                >
                  Skills assessment
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* mobile navbar */}
      {!toggle && (
        <div
          className="xl:hidden h-[8vh] top-0 left-0 flex justify-between items-center w-full fixed px-[1em] py-[1em] z-20"
          style={{
            background: "rgba(247, 240, 240, 0.9)",
            backdropFilter: "blur(4px)",
            // zIndex: 2,
          }}
        >
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src={Logo} alt="" className="h-10 w-10 object-contain" />
              <h2 className="font-bold text-xl text-gray-600">
                AI Skilling Alliance
              </h2>
            </Link>
          </div>
          <div>
            <AiOutlineMenu
              className="text-3xl cursor-pointer"
              onClick={() => setToggle(true)}
            />
          </div>
        </div>
      )}

      {toggle && (
        <div
          className="xl:hidden h-[100vh] top-0 left-0  w-full fixed px-[1em] z-20"
          style={{
            background: "rgba(247, 240, 240, 0.9)",
            backdropFilter: "blur(3px)",
            // zIndex: 2,
          }}
        >
          <div className="flex justify-between items-center pt-[10px]">
            <div>
              <Link href="/">
                {/* <img src={Logo} loading="lazy" alt="" className="h-14 w-14" /> */}
                {/* <h2 className="font-bold text-3xl">KAIA</h2> */}
              </Link>
            </div>
            <div>
              <AiOutlineClose
                className="text-3xl cursor-pointer"
                onClick={() => setToggle(false)}
              />
            </div>
          </div>
          {/* links */}
          <div className="pt-[1em]">
            <ul className="flex flex-col my-[1em] gap-[20px] text-end">
              {Navlinks?.map((item) => (
                <li
                  key={item.id}
                  className={`hover:text-[#0067b8] text-inherit no-underline cursor-pointer`}
                  style={{ borderBottom: "1px solid #535353" }}
                  onClick={() => {
                    // handleClick(item);
                    setToggle(false);
                  }}
                >
                  <Link
                    href={item.goTo}
                    className={`${
                      item.title === active ? "text-[#0067b8]" : "text-inherit"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="https://skills.ai4sp.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#0067b8] text-white px-3 lg:px-3 py-2 rounded-md text-md text-center"
                >
                  Skills assessment
                </Link>
              </li>
            </ul>
          </div>
          {/*  */}
        </div>
      )}
    </div>
  );
};

export default Navbar;
