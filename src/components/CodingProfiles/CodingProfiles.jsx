import React from "react";
import { FaCode } from "react-icons/fa6";
import "./CodingProfileCSS.css";

const BASE = import.meta.env.BASE_URL + "images/codingProfileIcons/";

const codingProfiles = [
  {
    name: "LeetCode",
    link: "https://leetcode.com/u/yogesh_1___/",
    icon: BASE + "leetcode.png",
  },
  {
    name: "CodeChef",
    link: "https://www.codechef.com/users/yogesh_1_saini",
    icon: BASE + "codechef.jpg",
  },
  {
    name: "Codeforces",
    link: "https://codeforces.com/profile/yogesh_1___",
    icon: BASE + "codeforces.png",
  },
  {
    name: "GeeksforGeeks",
    link: "https://www.geeksforgeeks.org/user/yogesh_1___/?ref=header_profile",
    icon: BASE + "gfg.png",
  },
  {
    name: "AtCoder",
    link: "https://atcoder.jp/users/yogesh_1___",
    icon: BASE + "atcoder.png",
  },
];

const CodingProfilesSection = () => {
  return (
    <div id="Coding-profiles" className="coding-profiles-section">
      <h2 data-reveal="up">
        <FaCode aria-hidden="true" /> My Programming Profiles
      </h2>

      <div className="coding-profiles-container">
        {codingProfiles.map((profile, index) => (
          <a
            key={profile.name}
            href={profile.link}
            target="_blank"
            rel="noopener noreferrer"
            className="coding-profile-link"
            data-reveal="pop"
            style={{ "--reveal-delay": `${index * 70}ms` }}
          >
            <img
              draggable="false"
              src={profile.icon}
              alt={profile.name}
              className="coding-profile-icon"
              loading="lazy"
              decoding="async"
              width={64}
              height={64}
            />
          </a>
        ))}
      </div>
    </div>
  );
};

export default CodingProfilesSection;
