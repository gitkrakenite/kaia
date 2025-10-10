import React from "react";

const Objectives = () => {
  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-8 mt-[3em] items-center">
      <div className="flex-[0.4]">
        <h2
          className="text-3xl sm:text-5xl font-bold mb-8 text-zinc-800 text-center"
          style={{ lineHeight: "1.5em" }}
        >
          Our Core Objectives
        </h2>
      </div>
      <div className="hidden md:block h-[10em] bg-gray-500 w-[2px] rounded-xl" />
      <div>
        <div className="mb-6">
          <h2 className="font-semibold mb-1 text-lg">
            1. Build a Coordinated Ecosystem
          </h2>
          <p>
            Act as the central hub to connect disparate initiatives across
            government, industry, and academia, eliminating duplication and
            aligning efforts for maximum impact.
          </p>
        </div>
        <div className="mb-6">
          <h2 className="font-semibold mb-1 text-lg">
            2.Drive Responsible Adoption
          </h2>
          <p>
            Establish policy guardrails and ethical frameworks that ensure AI is
            deployed safely, accountably, and for the public good, making Kenya
            a global benchmark for responsible AI.
          </p>
        </div>
        <div className="mb-6">
          <h2 className="font-semibold mb-1 text-lg">
            3.Future-Proof Our Workforce
          </h2>
          <p>
            Equip Kenyan youth and businesses with cutting-edge AI skills,
            ensuring they are not left behind but are instead the architects of
            new digital jobs and industries.
          </p>
        </div>
        <div className="mb-6">
          <h2 className="font-semibold mb-1 text-lg">
            4.Amplify Kenyan Innovation
          </h2>
          <p>
            Identify, support, and scale homegrown AI solutions that solve local
            and global challenges, showcasing Kenya's ingenuity on the world
            stage.
          </p>
        </div>
        <div className="mb-6">
          <h2 className="font-semibold mb-1 text-lg">
            5.Attract Investment & Partnerships
          </h2>
          <p>
            Signal Kenya's commitment and readiness to the world, attracting the
            capital, technology, and international collaborations needed to
            build a thriving AI economy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Objectives;
