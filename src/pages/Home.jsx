import React from "react";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";
import NewsCard from "../components/NewsCard";

const mockArticles = [
  {
    id: 1,
    author: "Awlad Hossain",
    date: "2022-08-24",
    authorImg: "https://placehold.co/100x100",
    title:
      "Biden Pledges Nearly $3 Billion To Ukraine In Largest U.S. Military Aid Package Yet",
    thumbnail: "https://placehold.co/600x350",
    metadata: "Wednesday, August 24, 2022 | Tag Cloud Tags: Biden, EU, Euro...",
    excerpt:
      "Wednesday, August 24, 2022 | U.S. President Joe Biden has announced nearly $3 billion in new U.S. military aid package...",
    rating: 4.9,
    views: 499,
  },
  {
    id: 2,
    author: "Awlad Hossain",
    date: "2022-08-24",
    authorImg: "https://placehold.co/100x100",
    title:
      "Biden Pledges Nearly $3 Billion To Ukraine In Largest U.S. Military Aid Package Yet",
    thumbnail: "https://placehold.co/600x350",
    metadata: "Wednesday, August 24, 2022 | Tag Cloud Tags: Biden, EU, Euro...",
    excerpt:
      "Wednesday, August 24, 2022 | U.S. President Joe Biden has announced nearly $3 billion in new U.S. military aid package...",
    rating: 4.9,
    views: 499,
  },
];

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6 my-8">
      {/* Left Column */}
      <div className="md:col-span-1">
        <LeftSidebar />
      </div>

      {/* Main Content Column */}
      <div className="md:col-span-2">
        <h3 className="font-bold text-lg mb-4 text-gray-800">
          Dragon News Home
        </h3>
        {mockArticles.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>

      {/* Right Column */}
      <div className="md:col-span-1">
        <RightSidebar />
      </div>
    </div>
  );
}
