import AimedAt from "@/components/aimedAt/AimedAt";
import Believe from "@/components/believe/Believe";
import Courses from "@/components/courses/Courses";
import EventsCarousel from "@/components/eventscarousel/EventsCarousel";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";
import Partners from "@/components/partners/Partners";
import Pillars from "@/components/pillars/Pillars";
import RequestInfo from "@/components/requestInfo/RequestInfo";
import VidHero from "@/components/vidHero/Hero";
import NewsCarousel from "@/components/newscarousel/NewsCarousel";

export default function Home() {
  return (
    <div>
      <Navbar />

      {/* <Hero /> */}
      {/* <SecHero /> */}
      <VidHero />

      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <Believe />
      </div>

      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <Pillars />
      </div>

      <AimedAt />

      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <Partners />
      </div>

      <RequestInfo />

      <div className="px-[2em]  xl:px-[5em] mt-[30px]">
        <Courses />
        {/* <Kenya /> */}
      </div>

      {/* talk about copilot */}

      {/* <Insights /> */}
      <div className="bg-gray-100">
        <NewsCarousel />
        <EventsCarousel />
      </div>

      <Footer />
    </div>
  );
}
