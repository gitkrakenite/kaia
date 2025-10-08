import Navbar from "@/components/navbar/Navbar";
import React from "react";
import styles from "./insights.module.css";
import Footer from "@/components/footer/Footer";
import InsightList from "@/components/insightList/InsightList";

const Insights = () => {
  return (
    <div>
      <Navbar />
      <div className="mt-[6em]">
        {/* top part */}
        <div className={styles.topContainerGradient}>
          <div className="flex items-end">
            <div className="flex-[0.5]">
              <h2 className="text-white text-5xl mb-4">KAIA's</h2>
              <p className="textItalic text-3xl text-white mb-8"> - INSIGHTS</p>
            </div>
            <div className="flex-[0.5]">
              <p className="text-white">
                Welcome to Insights and perspectives from KAIA's partners,
                researchers and community.
              </p>
            </div>
          </div>
        </div>

        {/* article list */}
        <InsightList />

        <div className="px-[2em]  xl:px-[5em] mt-[30px]">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Insights;
