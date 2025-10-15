"use client";
import MemberList from "@/components/memberList/MemberList";
import Navbar from "@/components/navbar/Navbar";
import React from "react";
import styles from "./membership.module.css";
import Footer from "@/components/footer/Footer";
import { useRouter } from "next/router";
import Link from "next/link";
import WhyJoin from "@/components/whyJoin/WhyJoin";
import BackImg from "@/../public/productivity.jpg";
import Assess from "@/../public/assess.png";
import Image from "next/image";

const Membership = () => {
  return (
    <div>
      <Navbar />
      <div className="mt-[4em]" />

      {/* top part */}

      <div className="relative w-full h-[85vh] sm:h-[65vh] overflow-hidden">
        <Image
          src={BackImg}
          alt="BackImage"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />

        {/* dark overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-[#0067b8]/90" />

        {/* content overlay */}
        <div className="absolute w-full h-full top-0 px-[2em] xl:px-[5em] flex flex-col justify-center">
          <div>
            <div>
              <div className="flex flex-col lg:flex-row items-center gap-5">
                <div className="flex-[0.4] lg:flex-[0.5]">
                  <h2 className="text-[2.4em] font-[500] mb-[1em] sm:mb-[1.4em]  text-white">
                    Sign Up to Join the Alliance
                  </h2>
                  <p className=" text-white">
                    Sign up today to join us in this vital mission. By
                    supporting the AI Skilling Alliance, you will play a
                    critical role in building and transforming AI adoption in
                    the region. Driving economic prosperity, building a future
                    ready workforce and solving the most pressing challenges. Be
                    part of the change and ensure that no one is left behind in
                    the AI revolution.​ ​
                  </p>
                  <div className="mt-5" />
                  <Link href="/membershipform">
                    <button className={styles.heroButton}>Join Us Today</button>
                  </Link>
                </div>
                <div className="flex-[0.5]">
                  {/* image */}
                  <div className="w-full h-[200px] sm:h-[250px] lg:h-[300px] 2xl:h-[350px] hidden lg:block relative">
                    <Image
                      src={Assess}
                      alt="membership"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <WhyJoin />

      {/* list */}
      <MemberList />

      <div className="">
        <Footer />
      </div>
    </div>
  );
};

export default Membership;
