import React, { useState } from 'react';
import './App.css';

// ============================================
// COURSE DATA - Edit your content here
// ============================================
const coursesData = [
  {
    id: 1,
    title: "All Courses",
    count: "23",
    description: "courses you're powering through right now.",
    // Put your icon images in: public/images/
    // Then use paths like: "/images/react-icon.png"
    icons: [
      { src: "/images/icon1.png", alt: "React" },
      { src: "/images/icon2.png", alt: "Social" },
      { src: "/images/icon3.png", alt: "Vue" },
      { src: "/images/icon4.png", alt: "Design" },
    ],
  },
  {
    id: 2,
    title: "Upcoming Courses",
    count: "05",
    description: "exciting new courses waiting to boost your skills.",
    icons: [
      { src: "/images/icon1.png", alt: "React" },
      { src: "/images/icon2.png", alt: "Social" },
      { src: "/images/icon3.png", alt: "Vue" },
      { src: "/images/icon4.png", alt: "Design" },
    ],
  },
  {
    id: 3,
    title: "Ongoing Courses",
    count: "10",
    description: "currently happening—don't miss out on the action!",
    icons: [
      { src: "/images/icon1.png", alt: "React" },
      { src: "/images/icon2.png", alt: "Social" },
      { src: "/images/icon3.png", alt: "Vue" },
      { src: "/images/icon4.png", alt: "Design" },
    ],
  },
];

// ============================================
// MAIN APP COMPONENT
// ============================================
function App() {
  // This state tracks which card is currently expanded
  const [activeCard, setActiveCard] = useState(1);

  return (
    <div className="page-wrapper">

      {/* ---- HEADER ---- */}
      <div className="header">
        <p className="subtitle">Explore our classes and master trending skills!</p>
        <h1 className="title">
          Dive Into <span className="green-text">What's Hot Right Now!</span> 🔥
        </h1>
      </div>

      {/* ---- THREE CARDS ---- */}
      <div className="cards-row">
        {coursesData.map((course) => {
          const isActive = activeCard === course.id;

          return (
            <div
              key={course.id}
              className={`card ${isActive ? "card--active" : "card--inactive"}`}
              onClick={() => setActiveCard(course.id)}
            >
              {isActive ? (
                /* ====== EXPANDED VIEW ====== */
                <div className="expanded">
                  {/* Top-right link */}
                  <div className="expanded__top">
                    <span className="view-link">View all Courses →</span>
                  </div>

                  {/* Icon images */}
                  <div className="expanded__icons">
                    {course.icons.map((icon, i) => (
                      <div className="icon-box" key={i}>
                        <img src={icon.src} alt={icon.alt} />
                      </div>
                    ))}
                  </div>

                  {/* Bottom: big number + text */}
                  <div className="expanded__bottom">
                    <div className="big-number">
                      {course.count}<sup>+</sup>
                    </div>
                    <div className="info-text">
                      <h2>{course.title}</h2>
                      <p>{course.description}</p>
                    </div>
                  </div>
                </div>
              ) : (
                /* ====== COLLAPSED VIEW ====== */
                <div className="collapsed">
                  <div className="collapsed__label">
                    <h3 className="collapsed__title">{course.title}</h3>
                    <p className="collapsed__desc">{course.description}</p>
                  </div>
                  <div className="collapsed__number">
                    {course.count}<sup>+</sup>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
