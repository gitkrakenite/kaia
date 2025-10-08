import Believe from "@/components/believe/Believe";
import Courses from "@/components/courses/Courses";
import Footer from "@/components/footer/Footer";
import Hero from "@/components/hero/Hero";
import Insights from "@/components/insightscarousel/Insights";
import Kenya from "@/components/kenya/Kenya";
import Navbar from "@/components/navbar/Navbar";
import NewsLetterBox from "@/components/newsletterbox/NewsLetterBox";
import Partners from "@/components/partners/Partners";
import Pillars from "@/components/pillars/Pillars";
import SecHero from "@/components/secHero/SecHero";
import Test from "@/components/Test";
import VidHero from "@/components/vidHero/Hero";
import WhyJoin from "@/components/whyJoin/WhyJoin";

import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Navbar />

      {/* <Hero /> */}
      {/* <SecHero /> */}
      <VidHero />

      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <Believe />
        <Pillars />
        <Partners />
        <WhyJoin />
        <Kenya />
      </div>

      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <Courses />
      </div>

      {/* talk about copilot */}

      <Insights />

      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <NewsLetterBox />
      </div>

      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <Footer />
      </div>

      {/* 
        page with a form to subscribe newsletter
        membership form to register as a member
        membership page to view other members
        authentication pages (super admins, partner admins)
      */}
      {/*  */}
    </div>
  );
}
