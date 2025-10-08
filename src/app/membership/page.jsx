"use client";
import MemberList from "@/components/memberList/MemberList";
import Navbar from "@/components/navbar/Navbar";
import React from "react";
import styles from "./membership.module.css";
import Footer from "@/components/footer/Footer";
import { useRouter } from "next/router";
import Link from "next/link";

const Membership = () => {
  return (
    <div>
      <Navbar />
      <div className="mt-[6em]" />
      {/* top part */}
      <div className={styles.topContainerGradient}>
        <div className="flex items-center">
          <div className="flex-[0.5]">
            <h2 className="text-white text-5xl mb-4">Browse KAIA's</h2>
            <p className="textItalic text-3xl text-white mb-8"> - Members</p>
          </div>
          <div className="flex-[0.5]">
            <p className="text-white">
              Our work is dedicated to turning isolated advancements into a
              coordinated national movement, ensuring that the immense benefits
              of AI drive economic prosperity, create future-ready jobs, and
              solve our most pressing challenges.
              <br />
              Kenya's AI innovation is thriving but fragmented. KAIA is the
              central hub connecting stakeholders, aligning strategies, and
              building the guardrails for scalable, ethical, and transformative
              AI adoption across the nation.
            </p>
            <div className="mt-5" />
            <Link href="/membershipform">
              <button className={styles.heroButton}>Join Us Today</button>
            </Link>
          </div>
        </div>
      </div>

      {/* list */}
      <MemberList />

      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <Footer />
      </div>
    </div>
  );
};

export default Membership;
