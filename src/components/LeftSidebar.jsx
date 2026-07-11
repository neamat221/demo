import React from "react";
import { NavLink } from "react-router";

const categories = [
  "National News",
  "Breaking News",
  "Regular News",
  "International News",
  "Sports",
  "Entertainment",
  "Culture",
  "Arts",
  "All News",
];

const miniArticles = [
  {
    id: 1,
    title: "Bayern Slams Authorities Over Flight Delay to Club World Cup",
    category: "Sports",
    date: "Jan 4, 2022",
    img: "https://placehold.co/300x200",
  },
  {
    id: 2,
    title: "Bayern Slams Authorities Over Flight Delay to Club World Cup",
    category: "Sports",
    date: "Jan 4, 2022",
    img: "https://placehold.co/300x200",
  },
  {
    id: 3,
    title: "Bayern Slams Authorities Over Flight Delay to Club World Cup",
    category: "Sports",
    date: "Jan 4, 2022",
    img: "https://placehold.co/300x200",
  },
];

export default function LeftSidebar() {
  return (
    <aside className="space-y-6">
      <div>
        <h3 className="font-bold text-lg mb-4 text-gray-800">All Category</h3>
        <div className="flex flex-col gap-1">
          {categories.map((cat, i) => (
            <NavLink
              key={i}
              to={`/category/${cat.toLowerCase().replace(" ", "-")}`}
              className={({ isActive }) =>
                `w-full text-left px-6 py-3 rounded font-semibold text-sm transition ${
                  isActive ||
                  (cat === "National News" && window.location.pathname === "/")
                    ? "bg-gray-200 text-gray-800"
                    : "text-gray-400 hover:bg-gray-50 hover:text-gray-700"
                }`
              }
            >
              {cat}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Mini Mini Cards Below Categories */}
      <div className="space-y-4 pt-4">
        {miniArticles.map((art) => (
          <div key={art.id} className="space-y-2">
            <img
              src={art.img}
              alt="News"
              className="w-full rounded h-40 object-cover"
            />
            <h4 className="font-bold text-sm text-gray-800 leading-snug">
              {art.title}
            </h4>
            <div className="flex items-center gap-4 text-xs font-semibold text-gray-500">
              <span className="text-gray-800">{art.category}</span>
              <span className="flex items-center gap-1">🕒 {art.date}</span>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
