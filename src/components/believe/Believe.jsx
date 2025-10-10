"use client";

import React from "react";
import styles from "./believe.module.css";
import Link from "next/link";

const Believe = () => {
  return (
    <div className=" sm:w-[90%] lg:w-[80%] xl:w-[70%] m-auto mt-[2em] mb-[2.5em] sm:mb-[2.3em]">
      <h2
        className=" text-3xl sm:text-5xl font-bold mb-3  text-center text-[#0067b8]"
        style={{ lineHeight: "1.4em" }}
      >
        The Alliance
      </h2>

      <p
        className=" text-xl sm:text-4xl text-gray-800 text-center"
        style={{ lineHeight: "1.4em" }}
      >
        {" "}
        We are the central, national platform where government strategy,
        industry innovation, academic research, and community advocacy converge.
        Our work is dedicated to{" "}
        <span className={styles.textItalic}>
          turning isolated advancements into a coordinated national movement
        </span>
        , ensuring that the immense benefits of AI drive economic prosperity,
        create future-ready jobs, and solve our most pressing challenges.
      </p>
      {/* <div className="flex justify-center mt-10">
        <Link href="#">
          <button className={styles.abtButton}>More About Us</button>
        </Link>
      </div> */}
    </div>
  );
};

export default Believe;
