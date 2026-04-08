"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  // state to track which hover image is currently shown in card 2
  const [card2Index, setCard2Index] = useState(0);

  // array storing hover images and texts for card 2
  const card2HoverContent = [
    {
      img: "/images/card2hover1.png",
      text: "Focused Faces-learning mode :ON!",
    },
    {
      img: "/images/card2hover2.png",
      text: "Laptops, lessons, and a whole lot of growth!",
    },
  ];

  return (
    <main>
      <h3>Your SkillShikshya Journey</h3>
      <h1>
        <span style={{ color: "#1DA077" }}>Step</span> In.{" "}
        <span style={{ color: "#1DA077" }}>Skill</span> Up.{" "}
        <span style={{ color: "#1DA077" }}>Stand</span> Out.🚀
      </h1>

      <div className="grid">
        <div className="card card-red">
          <div className="card-content default-content">
            <Image
              src="/images/clarity.png"
              alt="clarity"
              width={150}
              height={150}
              className="default-img"
            />

            <div className="card-text default-text">
              <h2>Start with Clarity</h2>
              <h4>Step into a better learning path.</h4>
              <p>
                Overwhelmed by too many learning options? SkillSikshya provide a
                clear, curated roadmap from the start. Whether you are a
                beginner or upskilling, we have a path tailored to your growth
              </p>
            </div>
          </div>

          <div className="hover-image">
            <div className="arrow arrow-left">←</div>
            <div className="arrow arrow-right">→</div>

            <Image
              src="/images/wow1.png"
              alt="wow1"
              width={80}
              height={80}
              className="wow1"
            />

            <Image
              src="/images/wow2.png"
              alt="wow2"
              width={80}
              height={80}
              className="wow2"
            />

            <Image
              src="/images/hover-card.png"
              alt="hover"
              width={200}
              height={280}
              className="hover-main-img"
            />

            <div className="hover-text">
              <h4>
                Clarity Unlocked — stickers, sips and skills all in one go!
              </h4>
            </div>
          </div>
        </div>

        <div className="card card-teal">
          <div className="card-content">
            <div className="card-text">
              <h2>Learn by Doing</h2>
              <h4>Practical skills, real projects.</h4>
              <p>
                Theory is great but actions is better. At SkillSikhshya, you
                learn by doing. Hands-on projects and real-world scenarios help
                you build,break, and create-leading to true mastery.
              </p>
            </div>

            <Image
              src="/images/learn.png"
              alt="clarity"
              width={150}
              height={150}
            />
          </div>

          <div className="hover-image">
            {/* left arrow: go to previous image */}
            <div
              className="arrow arrow-left"
              onClick={() =>
                setCard2Index(
                  (card2Index - 1 + card2HoverContent.length) %
                    card2HoverContent.length,
                )
              }
            >
              ←
            </div>

            {/* right arrow: go to next image */}
            <div
              className="arrow arrow-right"
              onClick={() =>
                setCard2Index((card2Index + 1) % card2HoverContent.length)
              }
            >
              →
            </div>

            {/* display current hover image based on card2Index */}
            <Image
              src={card2HoverContent[card2Index].img}
              alt="hover"
              width={200}
              height={280}
              className={
                card2Index === 1
                  ? "hover-main-img center-img"
                  : "hover-main-img"
              }
            />

            {/* display current hover text based on card2Index */}
            <div className="hover-text">
              <h4>{card2HoverContent[card2Index].text}</h4>
            </div>
          </div>
        </div>

        <div className="card card-purple">
          <div className="card-content">
            <Image
              src="/images/mentor.png"
              alt="mentor"
              width={150}
              height={150}
            />

            <div className="card-text">
              <h2>Get Mentored & Supported</h2>
              <h4>You're not learning alone.</h4>
              <p>
                Stuck or not feedbacK? SkillSikhshya's community of mentors and
                learners has your back with live supports, interactive
                discussions, and expert insights. You're never on your own.
              </p>
            </div>
          </div>
        </div>

        <div className="card card-brown">
          <div className="card-content">
            <div className="card-text">
              <h2>Achieve & Showcase</h2>
              <h4>Build your portfolio, get job-ready.</h4>
              <p>
                Your journey ends with achievement. Each completed project
                builds a portfolio showcasing your skills and job readiness,
                bringing you closer to that dream job, promotion, or your own
                venture.
              </p>
            </div>

            <Image src="/images/job.png" alt="job" width={150} height={150} />
          </div>
        </div>
      </div>
    </main>
  );
}
