import React from "react";
import { FaAward, FaMedal } from "react-icons/fa6";
import "./AchievementCSS.css";

const achievementsData = [
  {
    text: (
      <>
        <span className="highlight2">Specialist</span> on Codeforces with a maximum rating of <span className="highlight1">1470</span>.
      </>
    ),
    link: "https://codeforces.com/profile/yogesh_1___",
    linkLabel: "Codeforces profile ↗",
  },
  {
    text: (
      <>
        <span className="highlight2">Knight</span> at LeetCode with a maximum contest rating of <span className="highlight1">1891</span>, ranked in the top <span className="highlight1">5%</span> globally.
      </>
    ),
    link: "https://leetcode.com/u/yogesh_1___/",
    linkLabel: "LeetCode profile ↗",
  },
  {
    text: (
      <>
        <span className="highlight2">3-star(⭐)</span> on CodeChef with a maximum contest rating of <span className="highlight1">1660+</span>.
      </>
    ),
    link: "https://www.codechef.com/users/yogesh_1_saini",
    linkLabel: "CodeChef profile ↗",
  },
  {
    text: (
      <>
        Achieved a global rank of <span className="highlight1">982</span> out of <span className="highlight1">34,698</span> participants in LeetCode Biweekly Contest 135.
      </>
    ),
    link: "https://leetcode.com/contest/biweekly-contest-135/ranking/40/?region=global_v2",
    linkLabel: "Biweekly 135 ranking ↗",
  },
  {
    text: (
      <>
        Secured <span className="highlight1">50<sup>th</sup> place</span> globally in CodeChef Starters 185, among thousands of participants.
      </>
    ),
    link: "https://www.codechef.com/rankings/START185C?itemsPerPage=100&order=asc&page=1&search=yogesh_1_saini&sortBy=rank",
    linkLabel: "Starters 185 ranking ↗",
  },
  {
    text: (
      <>
        Solved <span className="highlight1">2,000+</span> DSA problems on LeetCode, GFG, Codeforces, and CodeChef.
      </>
    ),
    link: "https://codolio.com/profile/yogesh_1___",
    linkLabel: "Codolio profile ↗",
  },
];

const Achievements = () => {
  return (
    <div id="Achievement" className="achievements-section">
      <h2 data-reveal="fade">
        <FaMedal className="section-icon" aria-hidden="true" /> Achievements
      </h2>

      <div className="achievements-container">
        {achievementsData.map((achievement, index) => (
          <div
            key={index}
            className="achievement-item"
            data-reveal="pop"
            style={{ "--reveal-delay": `${index * 65}ms` }}
          >
            <FaAward className="achievement-icon" aria-hidden="true" />
            <p className="achievement-text">
              {achievement.text}{" "}
              <a
                href={achievement.link}
                target="_blank"
                rel="noopener noreferrer"
                className="achievement-link"
              >
                {achievement.linkLabel}
              </a>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
