"use client";

import React from "react";
import styles from "./believe.module.css";
import Link from "next/link";

const Believe = () => {
  return (
    <div className=" sm:w-[90%] lg:w-[80%] xl:w-[70%] m-auto mt-[2em] mb-[2.5em] sm:mb-[2.3em]">
      <h2
        className="  mb-3  text-center headerText"
        style={{ lineHeight: "1.4em" }}
      >
        The Mission
      </h2>

      <p
        className=" text-xl sm:text-2xl text-gray-800 text-center"
        style={{ lineHeight: "1.4em" }}
      >
        The Kenya AI Skilling Alliance brings together government, industry,
        academia, research and civil society to build an AI empowered nation by
        delivering AI skilling programs and developing inclusive, ethical
        policies and frameworks that position Kenya as a leader in responsible
        AI adoption.
      </p>
    </div>
  );
};

export default Believe;
